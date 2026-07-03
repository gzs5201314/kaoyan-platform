## 1. Architecture Design

```mermaid
flowchart TB
    subgraph Frontend
        A[React Components] --> B[React Router]
        B --> C[Zustand Store]
        C --> D[Axios API]
    end
    
    subgraph Backend
        E[Express API] --> F[PostgreSQL Database]
        E --> G[Supabase Auth]
    end
    
    D --> E
    
    subgraph External Services
        H[Chart.js]
        I[Lucide Icons]
    end
    
    A --> H
    A --> I
```

## 2. Technology Description

* **Frontend**: React\@18 + TypeScript + TailwindCSS\@3 + Vite

* **Initialization Tool**: vite-init (react-ts template)

* **Routing**: react-router-dom\@6

* **State Management**: zustand

* **HTTP Client**: axios

* **Charting**: chart.js + react-chartjs-2

* **Icons**: lucide-react

* **Backend**: Express\@4 + TypeScript

* **Database**: PostgreSQL

* **Authentication**: Supabase Auth

## 3. Route Definitions

| Route                 | Purpose | Component       |
| --------------------- | ------- | --------------- |
| `/`                   | 首页      | Home            |
| `/colleges`           | 院校查询    | CollegeList     |
| `/colleges/:id`       | 院校详情    | CollegeDetail   |
| `/plan`               | 备考计划    | StudyPlan       |
| `/plan/create`        | 创建计划    | CreatePlan      |
| `/plan/:id`           | 计划详情    | PlanDetail      |
| `/tools`              | 考研工具    | Tools           |
| `/tools/calculator`   | 分数线计算器  | ScoreCalculator |
| `/tools/guide`        | 报考指南    | ExamGuide       |
| `/tools/experiences`  | 经验分享    | Experiences     |
| `/profile`            | 个人中心    | Profile         |
| `/profile/favorites`  | 收藏管理    | Favorites       |
| `/profile/statistics` | 学习统计    | Statistics      |
| `/profile/settings`   | 设置      | Settings        |

## 4. API Definitions

### 4.1 院校相关 API

#### GET /api/colleges

获取院校列表

**Request**:

```typescript
{
  params: {
    keyword?: string;
    region?: string;
    type?: string;
    major?: string;
    page?: number;
    limit?: number;
  }
}
```

**Response**:

```typescript
{
  data: {
    id: number;
    name: string;
    logo: string;
    region: string;
    type: string;
    tier: string;
    avgScore: number;
    acceptanceRate: number;
    majors: string[];
  }[];
  total: number;
  page: number;
  limit: number;
}
```

#### GET /api/colleges/:id

获取院校详情

**Response**:

```typescript
{
  id: number;
  name: string;
  logo: string;
  region: string;
  type: string;
  tier: string;
  description: string;
  majors: { id: number; name: string; code: string }[];
  scores: { year: number; score: number; type: string }[];
  acceptanceRate: number;
  employmentRate: number;
}
```

### 4.2 资讯相关 API

#### GET /api/articles

获取资讯列表

**Request**:

```typescript
{
  params: {
    category?: string;
    page?: number;
    limit?: number;
  }
}
```

**Response**:

```typescript
{
  data: {
    id: number;
    title: string;
    summary: string;
    cover: string;
    category: string;
    views: number;
    likes: number;
    createdAt: string;
    author: string;
  }[];
  total: number;
}
```

#### GET /api/articles/:id

获取资讯详情

**Response**:

```typescript
{
  id: number;
  title: string;
  content: string;
  cover: string;
  category: string;
  views: number;
  likes: number;
  createdAt: string;
  author: string;
}
```

### 4.3 备考计划相关 API

#### POST /api/plans

创建备考计划

**Request**:

```typescript
{
  body: {
    title: string;
    description?: string;
    targetDate: string;
    targetScore: number;
    subjects: { name: string; dailyHours: number; targetScore: number }[];
  }
}
```

**Response**:

```typescript
{
  id: number;
  title: string;
  description: string;
  targetDate: string;
  targetScore: number;
  progress: number;
  createdAt: string;
}
```

#### GET /api/plans

获取用户备考计划列表

**Response**:

```typescript
{
  data: {
    id: number;
    title: string;
    description: string;
    targetDate: string;
    progress: number;
    completedTasks: number;
    totalTasks: number;
  }[];
}
```

#### GET /api/plans/:id

获取计划详情

**Response**:

```typescript
{
  id: number;
  title: string;
  description: string;
  targetDate: string;
  targetScore: number;
  progress: number;
  subjects: { name: string; dailyHours: number; targetScore: number; progress: number }[];
  tasks: { id: number; content: string; date: string; completed: boolean; subject: string }[];
}
```

#### PUT /api/plans/:id/tasks/:taskId/toggle

切换任务完成状态

**Response**:

```typescript
{
  success: boolean;
  taskId: number;
  completed: boolean;
}
```

### 4.4 收藏相关 API

#### POST /api/favorites

添加收藏

**Request**:

```typescript
{
  body: {
    type: 'college' | 'article' | 'major';
    targetId: number;
  }
}
```

#### GET /api/favorites

获取用户收藏列表

**Response**:

```typescript
{
  colleges: { id: number; name: string; logo: string; region: string }[];
  articles: { id: number; title: string; cover: string; category: string }[];
}
```

#### DELETE /api/favorites/:id

删除收藏

### 4.5 用户统计 API

#### GET /api/statistics

获取用户学习统计

**Response**:

```typescript
{
  totalStudyDays: number;
  totalTasksCompleted: number;
  totalStudyHours: number;
  weeklyData: { date: string; hours: number; tasks: number }[];
  monthlyData: { month: string; hours: number; tasks: number }[];
}
```

## 5. Server Architecture Diagram

```mermaid
flowchart TD
    A[Controller] --> B[Service]
    B --> C[Repository]
    C --> D[(Database)]
    
    subgraph Controller
        A1[CollegeController]
        A2[ArticleController]
        A3[PlanController]
        A4[FavoriteController]
        A5[StatisticsController]
    end
    
    subgraph Service
        B1[CollegeService]
        B2[ArticleService]
        B3[PlanService]
        B4[FavoriteService]
        B5[StatisticsService]
    end
    
    subgraph Repository
        C1[CollegeRepository]
        C2[ArticleRepository]
        C3[PlanRepository]
        C4[FavoriteRepository]
        C5[TaskRepository]
    end
    
    A1 --> B1 --> C1 --> D
    A2 --> B2 --> C2 --> D
    A3 --> B3 --> C3 --> D
    A3 --> B3 --> C5 --> D
    A4 --> B4 --> C4 --> D
    A5 --> B5 --> C3 --> D
    A5 --> B5 --> C5 --> D
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    COLLEGES ||--o{ MAJORS : has
    COLLEGES ||--o{ SCORES : has
    USERS ||--o{ PLANS : creates
    PLANS ||--o{ SUBJECTS : contains
    PLANS ||--o{ TASKS : has
    USERS ||--o{ FAVORITES : has
    ARTICLES ||--o{ COMMENTS : has
    
    COLLEGES {
        id int PK
        name varchar
        logo varchar
        region varchar
        type varchar
        tier varchar
        description text
        acceptance_rate float
        employment_rate float
        created_at timestamp
    }
    
    MAJORS {
        id int PK
        college_id int FK
        name varchar
        code varchar
        created_at timestamp
    }
    
    SCORES {
        id int PK
        college_id int FK
        year int
        score int
        type varchar
        created_at timestamp
    }
    
    USERS {
        id int PK
        email varchar
        name varchar
        avatar varchar
        created_at timestamp
    }
    
    PLANS {
        id int PK
        user_id int FK
        title varchar
        description text
        target_date date
        target_score int
        progress float
        created_at timestamp
    }
    
    SUBJECTS {
        id int PK
        plan_id int FK
        name varchar
        daily_hours float
        target_score int
        progress float
        created_at timestamp
    }
    
    TASKS {
        id int PK
        plan_id int FK
        subject_id int FK
        content text
        date date
        completed boolean
        created_at timestamp
    }
    
    FAVORITES {
        id int PK
        user_id int FK
        type varchar
        target_id int
        created_at timestamp
    }
    
    ARTICLES {
        id int PK
        title varchar
        summary text
        content text
        cover varchar
        category varchar
        views int
        likes int
        author varchar
        created_at timestamp
    }
    
    COMMENTS {
        id int PK
        article_id int FK
        user_id int FK
        content text
        created_at timestamp
    }
```

### 6.2 Data Definition Language

```sql
CREATE TABLE colleges (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    logo VARCHAR(500),
    region VARCHAR(100),
    type VARCHAR(50),
    tier VARCHAR(50),
    description TEXT,
    acceptance_rate FLOAT,
    employment_rate FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE majors (
    id SERIAL PRIMARY KEY,
    college_id INT REFERENCES colleges(id),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scores (
    id SERIAL PRIMARY KEY,
    college_id INT REFERENCES colleges(id),
    year INT NOT NULL,
    score INT NOT NULL,
    type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100),
    avatar VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE plans (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    target_date DATE,
    target_score INT,
    progress FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subjects (
    id SERIAL PRIMARY KEY,
    plan_id INT REFERENCES plans(id),
    name VARCHAR(100) NOT NULL,
    daily_hours FLOAT DEFAULT 0,
    target_score INT,
    progress FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    plan_id INT REFERENCES plans(id),
    subject_id INT REFERENCES subjects(id),
    content TEXT NOT NULL,
    date DATE NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE favorites (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    type VARCHAR(50) NOT NULL,
    target_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, type, target_id)
);

CREATE TABLE articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT,
    cover VARCHAR(500),
    category VARCHAR(50),
    views INT DEFAULT 0,
    likes INT DEFAULT 0,
    author VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    article_id INT REFERENCES articles(id),
    user_id INT REFERENCES users(id),
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO colleges (name, logo, region, type, tier, description, acceptance_rate, employment_rate) VALUES
('清华大学', '', '北京', '综合', '985/211', '中国顶尖综合性大学', 5.2, 98.5),
('北京大学', '', '北京', '综合', '985/211', '中国著名高等学府', 6.1, 97.8),
('复旦大学', '', '上海', '综合', '985/211', '华东地区顶尖大学', 8.3, 96.2),
('上海交通大学', '', '上海', '综合', '985/211', '国内一流研究型大学', 7.8, 97.1),
('浙江大学', '', '浙江', '综合', '985/211', '浙江省最高学府', 9.5, 95.8),
('南京大学', '', '江苏', '综合', '985/211', '历史悠久的著名大学', 8.9, 96.5),
('中国人民大学', '', '北京', '综合', '985/211', '人文社科领域顶尖', 7.2, 96.8),
('武汉大学', '', '湖北', '综合', '985/211', '中部地区龙头高校', 11.2, 94.5),
('华中科技大学', '', '湖北', '理工', '985/211', '理工科实力强劲', 10.5, 95.2),
('中山大学', '', '广东', '综合', '985/211', '华南地区著名学府', 12.1, 93.8);

INSERT INTO majors (college_id, name, code) VALUES
(1, '计算机科学与技术', '0812'),
(1, '软件工程', '0835'),
(1, '电子信息工程', '0807'),
(2, '经济学', '0201'),
(2, '金融学', '0203'),
(2, '法学', '0301'),
(3, '新闻传播学', '0503'),
(3, '工商管理', '1202'),
(3, '数学', '0701'),
(4, '机械工程', '0802'),
(4, '船舶与海洋工程', '0824'),
(4, '临床医学', '1002');

INSERT INTO scores (college_id, year, score, type) VALUES
(1, 2023, 385, '工学'),
(1, 2023, 390, '管理学'),
(1, 2022, 380, '工学'),
(1, 2022, 385, '管理学'),
(1, 2021, 375, '工学'),
(2, 2023, 380, '经济学'),
(2, 2023, 375, '法学'),
(2, 2022, 375, '经济学'),
(2, 2022, 370, '法学'),
(3, 2023, 370, '文学'),
(3, 2023, 375, '管理学'),
(4, 2023, 365, '工学'),
(4, 2023, 370, '医学'),
(5, 2023, 360, '工学'),
(5, 2023, 365, '管理学'),
(6, 2023, 365, '理学'),
(6, 2023, 370, '文学'),
(7, 2023, 375, '法学'),
(7, 2023, 380, '经济学'),
(8, 2023, 355, '工学'),
(8, 2023, 360, '文学'),
(9, 2023, 350, '工学'),
(9, 2023, 355, '医学'),
(10, 2023, 350, '工学'),
(10, 2023, 355, '管理学');

INSERT INTO articles (title, summary, content, cover, category, views, likes, author) VALUES
('2024年考研政策解读', '教育部发布最新考研政策，解读关键变化...', '<p>教育部近日发布了2024年全国硕士研究生招生工作管理规定...</p>', '', '政策', 12580, 892, '考研专家'),
('如何高效制定备考计划', '科学规划备考时间，提高学习效率...', '<p>考研备考是一场持久战，合理的计划是成功的关键...</p>', '', '经验', 8920, 654, '学长学姐'),
('计算机专业考研院校推荐', '盘点计算机专业实力强劲的院校...', '<p>计算机专业一直是考研热门方向，以下是一些值得关注的院校...</p>', '', '院校', 15630, 1230, '考研顾问'),
('数学复习方法总结', '从基础到强化，数学复习全攻略...', '<p>考研数学是很多同学的痛点，掌握正确方法至关重要...</p>', '', '经验', 9870, 789, '数学名师'),
('专业课备考技巧', '如何高效复习专业课，拿高分...', '<p>专业课占分比重较大，备考方法直接影响最终成绩...</p>', '', '经验', 7650, 543, '高分学长');
```

