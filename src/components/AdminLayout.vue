<template>
  <div class="admin-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="logo">
          <img src="/src/assets/logo.png" alt="Logo" />
          <span v-if="!sidebarCollapsed">GIS管理系统</span>
        </div>
        <button @click="toggleSidebar" class="toggle-btn">
          <span>☰</span>
        </button>
      </div>

      <nav class="sidebar-nav">
        <ul class="menu">
          <li v-for="item in menuItems" :key="item.id" class="menu-item">
            <a
                href="#"
                @click.prevent="selectMenu(item)"
                :class="{ active: currentMenu?.id === item.id }"
                class="menu-link"
            >
              <span class="menu-icon">{{ item.icon }}</span>
              <span v-if="!sidebarCollapsed" class="menu-text">{{ item.name }}</span>
            </a>

            <!-- 子菜单 -->
            <ul v-if="item.children && item.children.length > 0 && !sidebarCollapsed" class="submenu">
              <li v-for="child in item.children" :key="child.id" class="submenu-item">
                <a
                    href="#"
                    @click.prevent="selectMenu(child)"
                    :class="{ active: currentMenu?.id === child.id }"
                    class="submenu-link"
                >
                  {{ child.name }}
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 顶部导航栏 -->
      <header class="main-header">
        <div class="breadcrumb">
          <span class="breadcrumb-item">{{ currentMenu?.parent || '首页' }}</span>
          <span v-if="currentMenu" class="breadcrumb-separator">></span>
          <span v-if="currentMenu" class="breadcrumb-item current">{{ currentMenu.name }}</span>
        </div>

        <div class="header-actions">
          <div class="user-info">
            <img :src="userInfo.avatar" alt="头像" class="user-avatar" />
            <span class="user-name">{{ userInfo.name }}</span>
            <div class="user-menu">
              <button @click="showUserMenu = !showUserMenu" class="user-menu-btn">▼</button>
              <div v-if="showUserMenu" class="user-dropdown">
                <a href="#" @click.prevent="handleProfile">个人设置</a>
                <a href="#" @click.prevent="handleLogout">退出登录</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- 内容区域 -->
      <main class="content-area">
        <div v-if="!currentMenu" class="welcome-page">
          <h1>欢迎使用 GIS 管理系统</h1>
          <p>请从左侧菜单选择功能模块</p>
        </div>

        <!-- 仪表盘 -->
        <div v-else-if="currentMenu.id === 'dashboard'" class="dashboard">
          <h2>系统概览</h2>
          <div class="dashboard-grid">
            <div class="dashboard-card">
              <h3>总用户数</h3>
              <div class="dashboard-number">1,234</div>
            </div>
            <div class="dashboard-card">
              <h3>在线用户</h3>
              <div class="dashboard-number">89</div>
            </div>
            <div class="dashboard-card">
              <h3>今日访问</h3>
              <div class="dashboard-number">5,678</div>
            </div>
            <div class="dashboard-card">
              <h3>系统状态</h3>
              <div class="dashboard-status">正常</div>
            </div>
          </div>
        </div>

        <!-- 用户管理 -->
        <div v-else-if="currentMenu.id === 'users'" class="users-management">
          <h2>用户管理</h2>
          <div class="table-actions">
            <button class="btn btn-primary">新增用户</button>
            <input type="text" placeholder="搜索用户..." class="search-input" />
          </div>
          <div class="table-container">
            <table class="data-table">
              <thead>
              <tr>
                <th>ID</th>
                <th>用户名</th>
                <th>姓名</th>
                <th>邮箱</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td>1</td>
                <td>admin</td>
                <td>管理员</td>
                <td>admin@example.com</td>
                <td><span class="status active">正常</span></td>
                <td>
                  <button class="btn btn-sm">编辑</button>
                  <button class="btn btn-sm btn-danger">删除</button>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>user1</td>
                <td>用户一</td>
                <td>user1@example.com</td>
                <td><span class="status inactive">禁用</span></td>
                <td>
                  <button class="btn btn-sm">编辑</button>
                  <button class="btn btn-sm btn-danger">删除</button>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 菜单管理 -->
        <div v-else-if="currentMenu.id === 'menu'" class="menu-management">
          <h2>菜单管理</h2>
          <div class="table-actions">
            <button class="btn btn-primary" @click="showAddMenuModal = true">新增菜单</button>
          </div>
          <div class="table-container">
            <table class="data-table">
              <thead>
              <tr>
                <th>菜单名称</th>
                <th>图标</th>
                <th>排序</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="menu in menuItems" :key="menu.id">
                <td>{{ menu.name }}</td>
                <td>{{ menu.icon }}</td>
                <td>{{ menu.sort }}</td>
                <td><span class="status active">启用</span></td>
                <td>
                  <button class="btn btn-sm" @click="editMenu(menu)">编辑</button>
                  <button class="btn btn-sm btn-danger" @click="deleteMenu(menu)">删除</button>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 其他页面内容 -->
        <div v-else class="page-content">
          <h2>{{ currentMenu.name }}</h2>
          <p>这里是 {{ currentMenu.name }} 页面的内容</p>
        </div>
      </main>
    </div>

    <!-- 新增菜单模态框 -->
    <div v-if="showAddMenuModal" class="modal-overlay" @click="showAddMenuModal = false">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>新增菜单</h3>
          <button @click="showAddMenuModal = false" class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="addMenu">
            <div class="form-group">
              <label>菜单名称</label>
              <input v-model="newMenu.name" type="text" class="form-control" required />
            </div>
            <div class="form-group">
              <label>菜单图标</label>
              <input v-model="newMenu.icon" type="text" class="form-control" placeholder="如: 📊" />
            </div>
            <div class="form-group">
              <label>排序</label>
              <input v-model="newMenu.sort" type="number" class="form-control" />
            </div>
            <div class="modal-actions">
              <button type="button" @click="showAddMenuModal = false" class="btn">取消</button>
              <button type="submit" class="btn btn-primary">确定</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminLayout',
  data() {
    return {
      sidebarCollapsed: false,
      showUserMenu: false,
      showAddMenuModal: false,
      currentMenu: null,
      userInfo: {
        name: '管理员',
        username: 'admin',
        avatar: '/src/assets/logo.png'
      },
      menuItems: [
        {
          id: 'dashboard',
          name: '仪表盘',
          icon: '📊',
          sort: 1
        },
        {
          id: 'users',
          name: '用户管理',
          icon: '👥',
          sort: 2
        },
        {
          id: 'gis',
          name: 'GIS管理',
          icon: '🗺️',
          sort: 3,
          children: [
            { id: 'maps', name: '地图管理', parent: 'GIS管理' },
            { id: 'layers', name: '图层管理', parent: 'GIS管理' },
            { id: 'data', name: '数据管理', parent: 'GIS管理' }
          ]
        },
        {
          id: 'system',
          name: '系统管理',
          icon: '⚙️',
          sort: 4,
          children: [
            { id: 'menu', name: '菜单管理', parent: '系统管理' },
            { id: 'settings', name: '系统设置', parent: '系统管理' },
            { id: 'logs', name: '系统日志', parent: '系统管理' }
          ]
        }
      ],
      newMenu: {
        name: '',
        icon: '',
        sort: 0
      }
    }
  },
  mounted() {
    // 从localStorage获取用户信息
    const userInfo = localStorage.getItem('userInfo')
    if (userInfo) {
      this.userInfo = JSON.parse(userInfo)
    }
  },
  methods: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    selectMenu(menu) {
      this.currentMenu = menu
      this.showUserMenu = false
    },
    handleProfile() {
      this.showUserMenu = false
      alert('个人设置功能开发中...')
    },
    handleLogout() {
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('userInfo')
      this.$emit('logout')
    },
    addMenu() {
      const newId = 'menu_' + Date.now()
      this.menuItems.push({
        id: newId,
        name: this.newMenu.name,
        icon: this.newMenu.icon || '📄',
        sort: this.newMenu.sort || this.menuItems.length + 1
      })
      this.newMenu = { name: '', icon: '', sort: 0 }
      this.showAddMenuModal = false
    },
    editMenu(menu) {
      alert('编辑功能开发中: ' + menu.name)
    },
    deleteMenu(menu) {
      if (confirm('确定要删除菜单 "' + menu.name + '" 吗？')) {
        this.menuItems = this.menuItems.filter(item => item.id !== menu.id)
        if (this.currentMenu?.id === menu.id) {
          this.currentMenu = null
        }
      }
    }
  }
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
  background-color: #f5f5f5;
}

/* 侧边栏样式 */
.sidebar {
  width: 250px;
  background: #2c3e50;
  color: white;
  transition: width 0.3s ease;
  overflow: hidden;
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid #34495e;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
}

.logo img {
  width: 30px;
  height: 30px;
  margin-right: 10px;
}

.toggle-btn {
  background: none;
  border: none;
  color: white;
  font-size: 16px;
  cursor: pointer;
  padding: 5px;
}

.sidebar-nav {
  padding: 20px 0;
}

.menu {
  list-style: none;
  padding: 0;
  margin: 0;
}

.menu-item {
  margin-bottom: 5px;
}

.menu-link {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  color: #bdc3c7;
  text-decoration: none;
  transition: all 0.3s ease;
}

.menu-link:hover,
.menu-link.active {
  background-color: #34495e;
  color: white;
}

.menu-icon {
  font-size: 18px;
  width: 20px;
  margin-right: 10px;
}

.submenu {
  list-style: none;
  padding: 0;
  margin: 0;
  background-color: #34495e;
}

.submenu-link {
  display: block;
  padding: 8px 20px 8px 50px;
  color: #bdc3c7;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.submenu-link:hover,
.submenu-link.active {
  background-color: #3498db;
  color: white;
}

/* 主内容区样式 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.main-header {
  background: white;
  padding: 0 30px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.breadcrumb {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #666;
}

.breadcrumb-separator {
  margin: 0 10px;
  color: #999;
}

.breadcrumb-item.current {
  color: #333;
  font-weight: 500;
}

.header-actions {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  position: relative;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  margin-right: 8px;
}

.user-name {
  font-size: 14px;
  color: #333;
  margin-right: 5px;
}

.user-menu-btn {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  font-size: 12px;
}

.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
  min-width: 120px;
}

.user-dropdown a {
  display: block;
  padding: 8px 16px;
  color: #333;
  text-decoration: none;
  font-size: 14px;
}

.user-dropdown a:hover {
  background-color: #f5f5f5;
}

.content-area {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}

/* 欢迎页面 */
.welcome-page {
  text-align: center;
  padding: 100px 0;
  color: #666;
}

.welcome-page h1 {
  font-size: 36px;
  margin-bottom: 20px;
  color: #333;
}

/* 仪表盘 */
.dashboard h2 {
  margin-bottom: 30px;
  color: #333;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.dashboard-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
}

.dashboard-card h3 {
  margin-bottom: 15px;
  color: #666;
  font-size: 16px;
}

.dashboard-number {
  font-size: 36px;
  font-weight: bold;
  color: #3498db;
}

.dashboard-status {
  font-size: 18px;
  color: #27ae60;
  font-weight: bold;
}

/* 表格样式 */
.table-actions {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
}

.table-container {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  background-color: #f8f9fa;
  padding: 15px;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 1px solid #e0e0e0;
}

.data-table td {
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.data-table tr:hover {
  background-color: #f8f9fa;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status.active {
  background-color: #d4edda;
  color: #155724;
}

.status.inactive {
  background-color: #f8d7da;
  color: #721c24;
}

/* 按钮样式 */
.btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  color: #333;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: all 0.3s ease;
}

.btn:hover {
  background-color: #f5f5f5;
}

.btn-primary {
  background-color: #3498db;
  color: white;
  border-color: #3498db;
}

.btn-primary:hover {
  background-color: #2980b9;
}

.btn-danger {
  background-color: #e74c3c;
  color: white;
  border-color: #e74c3c;
}

.btn-danger:hover {
  background-color: #c0392b;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
  margin-right: 5px;
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  color: #333;
}

.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  color: #666;
  cursor: pointer;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #333;
  font-weight: 500;
}

.form-control {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.page-content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.page-content h2 {
  margin-bottom: 20px;
  color: #333;
}
