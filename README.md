# backend-coding-test

Node.js + Apollo Server 写的 GraphQL 接口，数据直接读题目给的几个 JSON 文件，没用数据库。

## 运行

需要 Node 20+：

```
npm install
npm start
```

服务在 http://localhost:4000 ，浏览器打开这个地址有现成的查询页面（Apollo Sandbox），可以直接在里面试。

## Token

所有请求都要带这个 header，不然会返回 401：

```
Authorization: Bearer f3b9a1c7e5d248f0a6b8c2d4e9f1a3b5c7
```

想换 token 就设环境变量 `API_TOKEN`，端口用 `PORT` 改。

## 示例查询

```graphql
query {
  node(nodeId: "6297164810f52524ba1a9300") {
    name
    parents { name }
    trigger { name resourceTemplate { name key schema } }
    responses { name platforms { integrationId localeGroups { localeGroupId variations { name responses } } } }
    actions { name resourceTemplate { name } }
  }
}
```

## 数据里几个要注意的地方

- node 的 `parents` 存的是父节点的 `compositeId`，不是 `_id`，别按 `_id` 去查
- action 分散在 `preActions` / `actions` / `postActions` 三个字段里，接口里合并成 `actions` 返回了
- 有的 resourceTemplate 没有 `createdAt`，但 schema 里这个字段是非空的，缺的时候拿 `updatedAt` 顶上
