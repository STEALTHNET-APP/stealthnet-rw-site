import { readFile, rename, writeFile } from 'node:fs/promises'
import { repositoryId } from '../data/github-releases.mjs'

const target = new URL('../data/forum.json', import.meta.url)
const sample = new URL('../data/forum-sample.json', import.meta.url)
const temporary = new URL(target.href + '.' + process.pid + '.tmp')
const [owner, name] = repositoryId.split('/')
const team = new Set(['OWNER', 'MEMBER', 'COLLABORATOR'])
const fullPages = 12
const restPages = 20

const person = 'login avatarUrl(size: 80) url'
const topicFields = `number title url createdAt updatedAt locked closed isAnswered upvoteCount
  authorAssociation author { ${person} } category { id } bodyHTML`

const metaQuery = `query Meta($owner: String!, $name: String!) {
  rateLimit { cost remaining }
  repository(owner: $owner, name: $name) {
    id
    hasDiscussionsEnabled
    discussionCategories(first: 25) { nodes { id name slug description isAnswerable } }
    pinnedDiscussions(first: 10) { nodes { discussion { number } } }
  }
}`

const fullQuery = `query Topics($owner: String!, $name: String!, $after: String) {
  rateLimit { cost remaining }
  repository(owner: $owner, name: $name) {
    discussions(first: 25, after: $after, orderBy: { field: UPDATED_AT, direction: DESC }) {
      pageInfo { hasNextPage endCursor }
      nodes {
        ${topicFields}
        comments(first: 50) {
          totalCount
          nodes {
            id url createdAt deletedAt isAnswer isMinimized upvoteCount authorAssociation bodyHTML
            author { ${person} }
            replies(first: 20) {
              totalCount
              nodes {
                id url createdAt deletedAt isMinimized authorAssociation bodyHTML
                author { ${person} }
              }
            }
          }
        }
        latest: comments(last: 1) {
          nodes { createdAt replies(last: 1) { nodes { createdAt } } }
        }
      }
    }
  }
}`

const restQuery = `query Rest($owner: String!, $name: String!, $after: String) {
  rateLimit { cost remaining }
  repository(owner: $owner, name: $name) {
    discussions(first: 100, after: $after, orderBy: { field: UPDATED_AT, direction: DESC }) {
      pageInfo { hasNextPage endCursor }
      nodes { ${topicFields} comments(first: 1) { totalCount } }
    }
  }
}`

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function graphql(query, variables, token) {
  for (let attempt = 1; ; attempt += 1) {
    let response
    try {
      response = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: 'bearer ' + token,
          'Content-Type': 'application/json',
          'User-Agent': 'stealthnet-rw-site',
        },
        body: JSON.stringify({ query, variables }),
        signal: AbortSignal.timeout(30000),
      })
    } catch (error) {
      if (attempt < 3) {
        await pause(5000 * attempt)
        continue
      }
      throw error
    }
    if (response.status >= 500 && attempt < 3) {
      await pause(5000 * attempt)
      continue
    }
    if (!response.ok) {
      const text = await response.text()
      throw new Error('GitHub GraphQL HTTP ' + response.status + ': ' + text.slice(0, 300))
    }
    const body = await response.json()
    if (body.errors?.length) {
      throw new Error('GitHub GraphQL: ' + body.errors.map((error) => error.message).join('; '))
    }
    const { cost, remaining } = body.data.rateLimit
    console.log(`Форум: запрос стоил ${cost}, осталось ${remaining}`)
    return body.data.repository
  }
}

function author(node, association) {
  if (!node) return null
  return {
    login: node.login,
    avatar: node.avatarUrl || '',
    url: node.url || '',
    team: team.has(association),
  }
}

function post(node) {
  return {
    id: node.id,
    url: node.url,
    createdAt: node.createdAt,
    author: author(node.author, node.authorAssociation),
    html: node.deletedAt ? '' : node.bodyHTML,
    deleted: Boolean(node.deletedAt),
    hidden: Boolean(node.isMinimized),
  }
}

function latest(stamps) {
  return stamps.filter(Boolean).reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a))
}

function topic(node) {
  return {
    number: node.number,
    title: node.title,
    url: node.url,
    category: node.category.id,
    createdAt: node.createdAt,
    updatedAt: node.updatedAt,
    author: author(node.author, node.authorAssociation),
    html: node.bodyHTML,
    upvotes: node.upvoteCount,
    answered: Boolean(node.isAnswered),
    locked: node.locked,
    closed: node.closed,
  }
}

function fullTopic(node) {
  const comments = node.comments.nodes.map((comment) => ({
    ...post(comment),
    answer: comment.isAnswer,
    upvotes: comment.upvoteCount,
    replyCount: comment.replies.totalCount,
    replies: comment.replies.nodes.map(post),
  }))
  const stamps = [node.createdAt, node.updatedAt]
  for (const comment of comments) {
    stamps.push(comment.createdAt, ...comment.replies.map((reply) => reply.createdAt))
  }
  for (const comment of node.latest.nodes) {
    stamps.push(comment.createdAt, ...comment.replies.nodes.map((reply) => reply.createdAt))
  }
  return {
    ...topic(node),
    activityAt: latest(stamps),
    commentCount: node.comments.totalCount,
    answers:
      node.comments.totalCount + comments.reduce((sum, comment) => sum + comment.replyCount, 0),
    comments,
    complete: true,
  }
}

function restTopic(node) {
  return {
    ...topic(node),
    activityAt: latest([node.createdAt, node.updatedAt]),
    commentCount: node.comments.totalCount,
    answers: node.comments.totalCount,
    comments: [],
    complete: false,
  }
}

async function collect(query, pages, after, convert, token, found) {
  let cursor = after
  for (let page = 0; page < pages; page += 1) {
    const { discussions } = await graphql(query, { owner, name, after: cursor }, token)
    for (const node of discussions.nodes) {
      if (!found.has(node.number)) found.set(node.number, convert(node))
    }
    if (!discussions.pageInfo.hasNextPage) return null
    cursor = discussions.pageInfo.endCursor
  }
  return cursor
}

async function fromGithub(token) {
  const meta = await graphql(metaQuery, { owner, name }, token)
  if (!meta.hasDiscussionsEnabled) throw new Error('В репозитории ' + repositoryId + ' выключены Discussions.')
  const found = new Map()
  const cursor = await collect(fullQuery, fullPages, null, fullTopic, token, found)
  if (cursor) await collect(restQuery, restPages, cursor, restTopic, token, found)
  return {
    sample: false,
    repository: repositoryId,
    repoNodeId: meta.id,
    fetchedAt: new Date().toISOString(),
    categories: meta.discussionCategories.nodes.map((category) => ({
      id: category.id,
      slug: category.slug,
      name: category.name,
      description: category.description || '',
      answerable: category.isAnswerable,
    })),
    pinned: meta.pinnedDiscussions.nodes.map((pin) => pin.discussion.number),
    discussions: [...found.values()],
  }
}

let data
if (process.env.FORUM_FROM_GITHUB === '1') {
  const token = process.env.GITHUB_TOKEN
  if (!token) throw new Error('Для FORUM_FROM_GITHUB=1 нужен GITHUB_TOKEN.')
  data = await fromGithub(token)
} else {
  data = JSON.parse(await readFile(sample, 'utf8'))
}
await writeFile(temporary, JSON.stringify(data) + '\n')
await rename(temporary, target)
console.log(
  `Форум: ${data.sample ? 'файл-образец' : 'GitHub Discussions'}, разделов ${data.categories.length}, тем ${data.discussions.length}`,
)
