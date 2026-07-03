import express from 'express';
import cors from 'cors';
import { colleges, articles, plans, examPhases, subjects } from '../src/data/mockData';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/colleges', (req, res) => {
  const { keyword, region, type, major, page = 1, limit = 10 } = req.query;
  
  let filtered = colleges;
  
  if (keyword) {
    filtered = filtered.filter(c => 
      c.name.includes(keyword as string) || 
      c.majors.some(m => m.name.includes(keyword as string))
    );
  }
  
  if (region && region !== '全部') {
    filtered = filtered.filter(c => c.region === region);
  }
  
  if (type && type !== '全部') {
    filtered = filtered.filter(c => c.type === type);
  }
  
  const start = (Number(page) - 1) * Number(limit);
  const end = start + Number(limit);
  
  res.json({
    data: filtered.slice(start, end),
    total: filtered.length,
    page: Number(page),
    limit: Number(limit),
  });
});

app.get('/api/colleges/:id', (req, res) => {
  const college = colleges.find(c => c.id === Number(req.params.id));
  if (college) {
    res.json(college);
  } else {
    res.status(404).json({ message: 'College not found' });
  }
});

app.get('/api/articles', (req, res) => {
  const { category, page = 1, limit = 10 } = req.query;
  
  let filtered = articles;
  
  if (category && category !== '全部') {
    filtered = filtered.filter(a => a.category === category);
  }
  
  const start = (Number(page) - 1) * Number(limit);
  const end = start + Number(limit);
  
  res.json({
    data: filtered.slice(start, end),
    total: filtered.length,
    page: Number(page),
    limit: Number(limit),
  });
});

app.get('/api/articles/:id', (req, res) => {
  const article = articles.find(a => a.id === Number(req.params.id));
  if (article) {
    res.json(article);
  } else {
    res.status(404).json({ message: 'Article not found' });
  }
});

app.get('/api/plans', (req, res) => {
  const { status } = req.query;
  
  let filtered = plans;
  
  if (status && status !== '全部') {
    filtered = filtered.filter(p => p.status === status);
  }
  
  res.json(filtered);
});

app.get('/api/plans/:id', (req, res) => {
  const plan = plans.find(p => p.id === Number(req.params.id));
  if (plan) {
    res.json(plan);
  } else {
    res.status(404).json({ message: 'Plan not found' });
  }
});

app.post('/api/plans', (req, res) => {
  const newPlan = {
    id: plans.length + 1,
    ...req.body,
    createdAt: new Date().toISOString(),
    status: 'active' as const,
  };
  plans.push(newPlan);
  res.status(201).json(newPlan);
});

app.get('/api/exam-phases', (req, res) => {
  res.json(examPhases);
});

app.get('/api/subjects', (req, res) => {
  res.json(subjects);
});

app.get('/api/statistics', (req, res) => {
  res.json({
    totalStudyHours: 320,
    totalTasksCompleted: 180,
    totalStudyDays: 45,
    averageDailyHours: 4.5,
    streak: 45,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
