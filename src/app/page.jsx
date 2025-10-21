"use client"
import React, { useState, useEffect } from "react"
import { Tabs, Spin, Layout, Divider, Menu } from "antd"
import { MenuOutlined } from "@ant-design/icons"
import Link from "next/link"
import dynamic from "next/dynamic"
import "../app/styles/global.css"

const { Content, Header, Sider } = Layout


const StudentsStatic = dynamic(() => import("../app/students/page"), {
  loading: () => <Spin tip="Loading Students..." />,
  ssr: false,
})

const StudentsServer = dynamic(() => import("../app/student-server/page"), {
  loading: () => <Spin tip="Loading Posts..." />,
  ssr: false,
})

export default function HomePage() {
  const [activeKey, setActiveKey] = useState("1")
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [activeKey])

  const items = [
    {
      key: "1",
      label: "Students",
      children: loading ? <Spin tip="Loading..." /> : <StudentsStatic />,
    },
    {
      key: "2",
      label: "Posts",
      children: loading ? <Spin tip="Loading..." /> : <StudentsServer />,
    },
  ]

  return (
    <Layout>
      
      <Sider
        collapsed={!open}
        style={{
          backgroundColor: "black",
          color: "white",
          minHeight: "100vh",
        }}
      >
        <Menu
          theme="dark"
          mode="inline"
          style={{
            backgroundColor: "black",
            color: "white",
            marginTop: "100px",
            padding: "40px",
          }}
        >
          <Menu.Item key="home">
            <Link href="/">Home</Link>
          </Menu.Item>
        </Menu>
      </Sider>

      
      <Layout>
        <Header
          style={{
            backgroundColor: "black",
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: "30px",
          }}
        >
          <MenuOutlined
            onClick={() => setOpen(!open)}
            style={{ fontSize: "30px", cursor: "pointer" }}
          />
          <p style={{ fontSize: "30px", margin: 0 }}>Abhirath</p>
        </Header>

        <Content style={{ padding: "50px" }}>
          <h1 style={{ fontSize: "40px", fontWeight: 500 }}>Data Dashboard</h1>
          <Divider />
          <Tabs activeKey={activeKey} onChange={setActiveKey} items={items} />
        </Content>
      </Layout>
    </Layout>
  )
}
