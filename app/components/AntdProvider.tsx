"use client";

import { ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";

/**
 * 企业级应用 Ant Design 配置
 * 可在此自定义主题 token、组件样式等
 */
const theme = {
  token: {
    colorPrimary: "#1677ff",
    borderRadius: 6,
  },
  // 按需覆盖组件样式
  // components: {},
};

export function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider locale={zhCN} theme={theme}>
      {children}
    </ConfigProvider>
  );
}
