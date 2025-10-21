"use client"
import React, { useEffect, useState } from "react"
import { Table, Layout, Spin } from "antd"
const { Content, Header } = Layout

export default function PostsPage() {
  const [posts, setPosts] = useState(null)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
  }, [])

  if (!posts) return <Spin tip="Loading posts..." />

  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Body", dataIndex: "body" },
  ]

  return (
    <Layout>

      <Content style={{ padding: 50 }}>
        
        <Table dataSource={posts.slice(0, 10)} columns={columns} rowKey="id" />
      </Content>
    </Layout>
  )
}
