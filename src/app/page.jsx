





"use client"
import "../app/styles/global.css"
import { Layout, Menu, Divider, Modal, Collapse, Tabs, Button, message } from "antd"
import { MenuOutlined } from "@ant-design/icons";
import Link from "next/link";
import React, { useState, useEffect, use } from "react";
const { Header, Sider, Content, Footer } = Layout
export default function Home() {

  const [Open, setOpen] = useState(false)
  const [MM, setMM] = useState(false)


  const hanOK = () => {
    setMM(false)
    alert("Byee")
    message.success("SUCCESS")
  }
  const hanCL = () => {
    setMM(false)
    message.success("SUCCESS CLOSED")
  }

  return (
    <div>
      <Layout>
        <Sider
          collapsed={!Open}
          style={{ backgroundColor: "black", height: "100vh" }}
        >
          <Menu theme="black" mode="inline" style={{ backgroundColor: "black", color: "white", marginTop: "70px", padding: "40px" }}>
            <Menu.Item ><Link style={{ color: "white" }} href="/">Menu</Link></Menu.Item>
            <Menu.Item><Link style={{ color: "white" }} href="/">Home</Link></Menu.Item>
          </Menu>

        </Sider>


        <Layout>

          <Header style={{ backgroundColor: "black", color: "white" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
              <MenuOutlined onClick={() => setOpen(!Open)} style={{ fontSize: "30px" }} />
              <p style={{ fontSize: "40px" }}>ABBYYY</p>
            </div>
          </Header>


          <Content style={{ padding: "50px" }}>
            <p style={{ fontSize: "50px", fontWeight: "600" }}>WELCOME...</p>
            <Divider />

            <Tabs defaultActiveKey="1">
              <Tabs.TabPane tab="The info" key="1">

                <Button type="primary" onClick={() => setMM(true)}>Show Info</Button>

                <Modal
                  open={MM}
                  onOk={hanOK}
                  onCancel={hanCL}

                >

                  <Tabs defaultActiveKey="2">

                    <Tabs.TabPane tab="Details" key="1">
                      This Website Was build by Abhirath
                    </Tabs.TabPane>

                    <Tabs.TabPane tab="More Info" key="2">

                      Abhirath is human from Earth 320, and now he is 16th years old

                    </Tabs.TabPane>

                  </Tabs>


                </Modal>

              </Tabs.TabPane>
            </Tabs>


            <Collapse style={{marginTop:"50px"}}>

              <Collapse.Panel header="About Me" key="1">
                His Name is Abhirath from Earth 320,
                he was born in jakarta on 2009, 19, june.
                and now he school in Tri ratna, grade 11.
              </Collapse.Panel>

              <Collapse.Panel header="About Her" key="2">
                Sorry, Nothing here...
              </Collapse.Panel>
            </Collapse>


          </Content>
        </Layout>

      </Layout>


    </div>
  )
}