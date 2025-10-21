"use client"
import React, { useEffect, useState } from "react"
import { Table, Layout, Spin } from "antd"
const { Content, Header } = Layout

export default function StudentsPage() {
  const [students, setStudents] = useState(null)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setStudents(data))
  }, [])

  if (!students) return <Spin tip="Loading students..." />

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Company", dataIndex: ["company", "name"] },
  ]

  return (
    <Layout>
   
      <Content style={{ padding: 50 }}>
       
        <Table dataSource={students} columns={columns} rowKey="id"  />
      </Content>
    </Layout>
  )
}
