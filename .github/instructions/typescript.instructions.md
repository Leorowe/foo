# TypeScript 编码规范

## 1. 基本原则

### 1.1 类型优先

- 始终为函数参数、返回值和变量提供明确的类型注解
- 避免使用 `any` 类型，优先使用 `unknown` 或具体类型
- 充分利用 TypeScript 的类型推断能力，但在公共 API 中显式声明类型

### 1.2 严格模式

- 启用 `strict` 模式和所有严格类型检查选项
- 使用 `noImplicitAny`、`strictNullChecks`、`strictFunctionTypes` 等

---

## 2. 命名规范

### 2.1 变量和函数

```typescript
// ✅ 推荐：使用 camelCase
const userName = 'John'
const isActive = true
function getUserData() {}
const handleClick = () => {}

// ❌ 避免：使用 snake_case 或 PascalCase
const user_name = 'John'
const UserName = 'John'
```

### 2.2 类和接口

```typescript
// ✅ 推荐：使用 PascalCase
class UserService {}
interface UserData {}
type ResponseStatus = 'success' | 'error'

// ✅ 接口命名不需要 I 前缀
interface User {} // 推荐
interface IUser {} // 不推荐
```

### 2.3 常量

```typescript
// ✅ 推荐：使用 UPPER_SNAKE_CASE 或 camelCase
const MAX_RETRY_COUNT = 3
const API_BASE_URL = 'https://api.example.com'

// 对于配置对象，使用 camelCase
const defaultConfig = {
  timeout: 3000,
  retries: 3,
}
```

### 2.4 枚举

```typescript
// ✅ 推荐：使用 PascalCase，成员使用 PascalCase
enum UserRole {
  Admin = 'ADMIN',
  User = 'USER',
  Guest = 'GUEST',
}

// ✅ 或者使用常量对象代替枚举
const UserRole = {
  Admin: 'ADMIN',
  User: 'USER',
  Guest: 'GUEST',
} as const

type UserRole = (typeof UserRole)[keyof typeof UserRole]
```

---

## 3. 类型定义

### 3.1 接口 vs 类型别名

```typescript
// ✅ 接口：用于对象形状定义，可扩展
interface User {
  id: number
  name: string
  email: string
}

// 接口可以扩展
interface AdminUser extends User {
  permissions: string[]
}

// ✅ 类型别名：用于联合类型、交叉类型、元组等
type Status = 'pending' | 'approved' | 'rejected'
type Point = [number, number]
type Callback = (data: string) => void
```

### 3.2 明确的类型注解

```typescript
// ✅ 推荐：显式类型注解
function calculateTotal(price: number, quantity: number): number {
  return price * quantity
}

const user: User = {
  id: 1,
  name: 'John',
  email: 'john@example.com',
}

// ❌ 避免：在简单场景下可以省略，但公共 API 应该显式声明
function add(a, b) {
  // 不推荐
  return a + b
}
```

### 3.3 避免 any

```typescript
// ❌ 避免
function processData(data: any) {
  return data.value
}

// ✅ 推荐：使用具体类型
interface DataItem {
  value: string
  timestamp: number
}

function processData(data: DataItem) {
  return data.value
}

// ✅ 如果类型真的未知，使用 unknown
function processUnknownData(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    return (data as DataItem).value
  }
  throw new Error('Invalid data')
}
```

### 3.4 可选属性和默认值

```typescript
// ✅ 推荐：使用可选属性
interface Config {
  apiUrl: string
  timeout?: number // 可选
  retries?: number
}

// ✅ 使用默认参数
function createConfig(apiUrl: string, timeout: number = 3000, retries: number = 3): Config {
  return { apiUrl, timeout, retries }
}
```

---

## 4. 函数和方法

### 4.1 箭头函数 vs 普通函数

```typescript
// ✅ 推荐：对于简短的回调使用箭头函数
const numbers = [1, 2, 3, 4]
const doubled = numbers.map((n) => n * 2)

// ✅ 推荐：对于需要 this 绑定的使用箭头函数
class Component {
  value = 10

  // 箭头函数自动绑定 this
  handleClick = () => {
    console.log(this.value)
  }
}

// ✅ 普通函数用于需要动态 this 或构造函数的场景
function createUser(name: string) {
  return {
    name,
    greet() {
      console.log(`Hello, ${this.name}`)
    },
  }
}
```

### 4.2 函数重载

```typescript
// ✅ 推荐：使用函数重载提供更精确的类型
function parseValue(value: string): string
function parseValue(value: number): number
function parseValue(value: boolean): boolean
function parseValue(value: string | number | boolean): string | number | boolean {
  return value
}
```

### 4.3 泛型函数

```typescript
// ✅ 推荐：使用泛型提供类型安全
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { id: 1, name: 'John' }
const userName = getProperty(user, 'name') // 类型为 string

// ✅ 泛型约束
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id)
}
```

---

## 5. 类和面向对象

### 5.1 访问修饰符

```typescript
// ✅ 推荐：明确声明访问修饰符
class UserService {
  private apiUrl: string
  protected timeout: number
  public retries: number

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl
    this.timeout = 3000
    this.retries = 3
  }

  public async fetchUser(id: number): Promise<User> {
    return this.makeRequest(`/users/${id}`)
  }

  private async makeRequest(endpoint: string): Promise<any> {
    // 实现...
  }
}
```

### 5.2 只读属性

```typescript
// ✅ 推荐：使用 readonly
interface User {
  readonly id: number
  name: string
}

class Config {
  readonly apiUrl: string

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl
  }
}
```

### 5.3 抽象类和接口

```typescript
// ✅ 推荐：使用抽象类定义基类
abstract class BaseService {
  protected abstract endpoint: string

  protected async fetch<T>(path: string): Promise<T> {
    // 通用实现
    return {} as T
  }

  abstract getAll(): Promise<any[]>
}

class UserService extends BaseService {
  protected endpoint = '/users'

  async getAll(): Promise<User[]> {
    return this.fetch<User[]>(this.endpoint)
  }
}
```

---

## 6. Vue 3 + TypeScript 最佳实践

### 6.1 组件定义

```typescript
// ✅ 推荐：使用 <script setup lang="ts">
<script setup lang="ts">
import { ref, computed } from 'vue';

interface User {
  id: number;
  name: string;
}

// Props 定义
interface Props {
  user: User;
  isActive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isActive: true,
});

// Emits 定义
interface Emits {
  (e: 'update', value: string): void;
  (e: 'delete', id: number): void;
}

const emit = defineEmits<Emits>();

// 响应式数据
const count = ref<number>(0);
const message = ref<string>('Hello');

// 计算属性
const displayName = computed(() => props.user.name.toUpperCase());
</script>
```

### 6.2 Composables

```typescript
// ✅ 推荐：为 composables 提供类型
import { ref, type Ref } from 'vue'

interface UseCounterReturn {
  count: Ref<number>
  increment: () => void
  decrement: () => void
}

export function useCounter(initialValue: number = 0): UseCounterReturn {
  const count = ref<number>(initialValue)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  return {
    count,
    increment,
    decrement,
  }
}
```

### 6.3 Pinia Store

```typescript
// ✅ 推荐：为 Pinia store 提供类型
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface User {
  id: number
  name: string
  email: string
}

export const useUserStore = defineStore('user', () => {
  // State
  const user = ref<User | null>(null)
  const isLoading = ref<boolean>(false)

  // Getters
  const isAuthenticated = computed(() => user.value !== null)

  // Actions
  async function login(email: string, password: string): Promise<void> {
    isLoading.value = true
    try {
      // API 调用
      user.value = { id: 1, name: 'John', email }
    } finally {
      isLoading.value = false
    }
  }

  function logout(): void {
    user.value = null
  }

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
  }
})
```

---

## 7. 错误处理

### 7.1 自定义错误类

```typescript
// ✅ 推荐：创建自定义错误类
class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public endpoint: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// 使用
async function fetchData(endpoint: string): Promise<any> {
  const response = await fetch(endpoint)
  if (!response.ok) {
    throw new ApiError('Failed to fetch data', response.status, endpoint)
  }
  return response.json()
}
```

### 7.2 类型安全的错误处理

```typescript
// ✅ 推荐：使用类型守卫
function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

try {
  await fetchData('/api/users')
} catch (error) {
  if (isApiError(error)) {
    console.error(`API Error: ${error.statusCode} - ${error.message}`)
  } else if (error instanceof Error) {
    console.error(`Error: ${error.message}`)
  } else {
    console.error('Unknown error')
  }
}
```

---

## 8. 实用工具类型

### 8.1 常用工具类型

```typescript
// Partial - 将所有属性变为可选
type PartialUser = Partial<User>

// Required - 将所有属性变为必需
type RequiredConfig = Required<Config>

// Readonly - 将所有属性变为只读
type ReadonlyUser = Readonly<User>

// Pick - 选择部分属性
type UserBasicInfo = Pick<User, 'id' | 'name'>

// Omit - 排除部分属性
type UserWithoutEmail = Omit<User, 'email'>

// Record - 创建键值对类型
type UserRoles = Record<string, string[]>
```

### 8.2 自定义工具类型

```typescript
// ✅ 推荐：创建项目特定的工具类型
type ApiResponse<T> = {
  data: T
  status: number
  message: string
}

type Nullable<T> = T | null

type AsyncFunction<T> = (...args: any[]) => Promise<T>
```

---

## 9. 代码组织

### 9.1 文件结构

```
src/
├── types/           # 类型定义
│   ├── user.ts
│   ├── api.ts
│   └── index.ts
├── utils/           # 工具函数
│   ├── validators.ts
│   └── helpers.ts
├── composables/     # Vue composables
│   └── useAuth.ts
└── stores/          # Pinia stores
    └── user.ts
```

### 9.2 模块导出

```typescript
// ✅ 推荐：使用命名导出
// user.ts
export interface User {
  id: number
  name: string
}

export function createUser(name: string): User {
  return { id: Date.now(), name }
}

// ✅ 集中导出
// types/index.ts
export * from './user'
export * from './api'
```

---

## 10. 性能和最佳实践

### 10.1 避免类型断言滥用

```typescript
// ❌ 避免
const user = response.data as User

// ✅ 推荐：使用类型守卫
function isUser(obj: any): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'number' &&
    typeof obj.name === 'string'
  )
}

if (isUser(response.data)) {
  const user = response.data
}
```

### 10.2 使用类型推断

```typescript
// ✅ 推荐：让 TypeScript 推断简单类型
const numbers = [1, 2, 3] // 推断为 number[]
const config = { timeout: 3000 } // 推断为 { timeout: number }

// ✅ 复杂类型显式声明
const complexConfig: Config = {
  apiUrl: 'https://api.example.com',
  timeout: 3000,
}
```

### 10.3 严格的 null 检查

```typescript
// ✅ 推荐：处理 null 和 undefined
function getUserName(user: User | null): string {
  // 使用可选链
  return user?.name ?? 'Anonymous'
}

// ✅ 非空断言（仅在确定不为 null 时使用）
const user = getUser()
console.log(user!.name) // 使用 ! 告诉 TS user 不为 null
```

---

## 11. 文档和注释

### 11.1 JSDoc 注释

```typescript
/**
 * 获取用户信息
 * @param id - 用户 ID
 * @returns 用户对象，如果未找到返回 null
 * @throws {ApiError} 当 API 调用失败时
 */
async function getUser(id: number): Promise<User | null> {
  // 实现...
}
```

### 11.2 TODO 注释

```typescript
// TODO: 添加缓存机制
// FIXME: 修复边界情况处理
// NOTE: 这个函数依赖外部 API
```

---

## 12. 测试

### 12.1 类型测试

```typescript
// ✅ 推荐：为复杂类型编写测试
import { expectType } from 'tsd'

type Result = ReturnType<typeof getUser>
expectType<Promise<User | null>>(getUser(1))
```

---

**最后更新**: 2025-10-16
