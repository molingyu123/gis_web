// 简单的路由管理器
class SimpleRouter {
    constructor() {
        this.routes = new Map()
        this.currentRoute = null
        this.guards = []
    }

    // 添加路由
    addRoute(path, component, options = {}) {
        this.routes.set(path, {
            component,
            meta: options.meta || {},
            requiresAuth: options.requiresAuth || false
        })
    }

    // 添加路由守卫
    beforeEach(guard) {
        this.guards.push(guard)
    }

    // 导航到指定路由
    async navigate(path, params = {}) {
        const route = this.routes.get(path)
        if (!route) {
            console.warn(`Route not found: ${path}`)
            return false
        }

        // 执行路由守卫
        for (const guard of this.guards) {
            const result = await guard(path, this.currentRoute)
            if (result === false) {
                return false
            }
            if (typeof result === 'string') {
                return this.navigate(result, params)
            }
        }

        this.currentRoute = {
            path,
            params,
            meta: route.meta
        }

        return true
    }

    // 获取当前路由
    getCurrentRoute() {
        return this.currentRoute
    }

    // 检查是否需要认证
    requiresAuth(path) {
        const route = this.routes.get(path)
        return route ? route.requiresAuth : false
    }
}

// 创建路由实例
const router = new SimpleRouter()

// 添加认证守卫
router.beforeEach((to, from) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

    if (router.requiresAuth(to) && !isLoggedIn) {
        return '/login'
    }

    if (to === '/login' && isLoggedIn) {
        return '/dashboard'
    }

    return true
})

// 定义路由
router.addRoute('/login', 'LoginPage')
router.addRoute('/dashboard', 'AdminLayout', { requiresAuth: true })
router.addRoute('/users', 'AdminLayout', { requiresAuth: true })
router.addRoute('/menu', 'AdminLayout', { requiresAuth: true })

export default router
