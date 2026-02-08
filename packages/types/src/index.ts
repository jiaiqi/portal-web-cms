/**
 * 共享类型定义
 * @packageDocumentation
 */

// API 响应类型
export interface ApiResponse<T = unknown> {
  /** 响应码，200 表示成功 */
  code: number
  /** 响应消息 */
  msg: string
  /** 响应数据 */
  data: T
}

// 分页参数
export interface PaginationParams {
  /** 当前页码，从 1 开始 */
  pageNum: number
  /** 每页条数 */
  pageSize: number
}

// 分页响应
export interface PaginationResult<T> {
  /** 数据列表 */
  rows: T[]
  /** 总条数 */
  total: number
}

// 通用实体基础类型
export interface BaseEntity {
  /** 创建时间 */
  createTime?: string
  /** 更新时间 */
  updateTime?: string
  /** 创建者 */
  createBy?: string
  /** 更新者 */
  updateBy?: string
  /** 备注 */
  remark?: string
}

// 用户信息
export interface UserInfo {
  /** 用户 ID */
  userId: number
  /** 用户名 */
  userName: string
  /** 昵称 */
  nickName: string
  /** 头像 */
  avatar?: string
  /** 邮箱 */
  email?: string
  /** 手机号 */
  phonenumber?: string
}

// 菜单类型
export interface MenuItem {
  /** 菜单 ID */
  menuId: number
  /** 菜单名称 */
  menuName: string
  /** 父菜单 ID */
  parentId: number
  /** 显示顺序 */
  orderNum: number
  /** 路由路径 */
  path: string
  /** 组件路径 */
  component?: string
  /** 菜单类型 (M目录 C菜单 F按钮) */
  menuType: 'M' | 'C' | 'F'
  /** 菜单图标 */
  icon?: string
  /** 子菜单 */
  children?: MenuItem[]
}
