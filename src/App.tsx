import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import CollegeList from './pages/CollegeList';
import CollegeDetail from './pages/CollegeDetail';
import StudyPlan from './pages/StudyPlan';
import CreatePlan from './pages/CreatePlan';
import PlanDetail from './pages/PlanDetail';
import Tools from './pages/Tools';
import ScoreCalculator from './pages/ScoreCalculator';
import ExamGuide from './pages/ExamGuide';
import Experiences from './pages/Experiences';
import ArticleDetail from './pages/ArticleDetail';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import Statistics from './pages/Statistics';
import Settings from './pages/Settings';
import './index.css';

type PageName = 'home' | 'colleges' | 'college-detail' | 'plan' | 'create-plan' | 'plan-detail' | 'tools' | 'calculator' | 'guide' | 'experiences' | 'article-detail' | 'profile' | 'favorites' | 'statistics' | 'settings';

interface PageState {
  name: PageName;
  params?: Record<string, string | number>;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageState>({ name: 'home' });
  const [pageHistory, setPageHistory] = useState<PageState[]>([]);
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/') {
      setCurrentPage({ name: 'home' });
    } else if (path.startsWith('/colleges/')) {
      const id = parseInt(path.split('/')[2]);
      setCurrentPage({ name: 'college-detail', params: { id } });
      setNavVisible(false);
    } else if (path === '/colleges') {
      setCurrentPage({ name: 'colleges' });
    } else if (path.startsWith('/plan/')) {
      const id = parseInt(path.split('/')[2]);
      if (path === '/plan/create') {
        setCurrentPage({ name: 'create-plan' });
      } else if (id) {
        setCurrentPage({ name: 'plan-detail', params: { id } });
      } else {
        setCurrentPage({ name: 'plan' });
      }
      setNavVisible(path === '/plan');
    } else if (path === '/plan') {
      setCurrentPage({ name: 'plan' });
    } else if (path.startsWith('/tools/')) {
      const subPath = path.split('/')[2];
      if (subPath === 'calculator') {
        setCurrentPage({ name: 'calculator' });
      } else if (subPath === 'guide') {
        setCurrentPage({ name: 'guide' });
      } else if (subPath === 'experiences') {
        const articleId = parseInt(path.split('/')[3]);
        if (articleId) {
          setCurrentPage({ name: 'article-detail', params: { id: articleId } });
        } else {
          setCurrentPage({ name: 'experiences' });
        }
      } else {
        setCurrentPage({ name: 'tools' });
      }
      setNavVisible(path === '/tools');
    } else if (path === '/tools') {
      setCurrentPage({ name: 'tools' });
    } else if (path.startsWith('/profile/')) {
      const subPath = path.split('/')[2];
      if (subPath === 'favorites') {
        setCurrentPage({ name: 'favorites' });
      } else if (subPath === 'statistics') {
        setCurrentPage({ name: 'statistics' });
      } else if (subPath === 'settings') {
        setCurrentPage({ name: 'settings' });
      } else if (subPath === 'plan') {
        setCurrentPage({ name: 'plan' });
      } else {
        setCurrentPage({ name: 'profile' });
      }
      setNavVisible(path === '/profile');
    } else if (path === '/profile') {
      setCurrentPage({ name: 'profile' });
    }
  }, []);

  const handleNavigate = (path: string) => {
    window.history.pushState({}, '', path);
    
    let newPage: PageState;
    
    if (path === '/') {
      newPage = { name: 'home' };
    } else if (path.startsWith('/colleges/')) {
      const id = parseInt(path.split('/')[2]);
      newPage = { name: 'college-detail', params: { id } };
      setNavVisible(false);
    } else if (path === '/colleges') {
      newPage = { name: 'colleges' };
      setNavVisible(true);
    } else if (path.startsWith('/plan/')) {
      const id = parseInt(path.split('/')[2]);
      if (path === '/plan/create') {
        newPage = { name: 'create-plan' };
      } else if (id) {
        newPage = { name: 'plan-detail', params: { id } };
      } else {
        newPage = { name: 'plan' };
      }
      setNavVisible(path === '/plan');
    } else if (path === '/plan') {
      newPage = { name: 'plan' };
      setNavVisible(true);
    } else if (path.startsWith('/tools/')) {
      const subPath = path.split('/')[2];
      if (subPath === 'calculator') {
        newPage = { name: 'calculator' };
      } else if (subPath === 'guide') {
        newPage = { name: 'guide' };
      } else if (subPath === 'experiences') {
        const articleId = parseInt(path.split('/')[3]);
        if (articleId) {
          newPage = { name: 'article-detail', params: { id: articleId } };
        } else {
          newPage = { name: 'experiences' };
        }
      } else {
        newPage = { name: 'tools' };
      }
      setNavVisible(path === '/tools');
    } else if (path === '/tools') {
      newPage = { name: 'tools' };
      setNavVisible(true);
    } else if (path.startsWith('/profile/')) {
      const subPath = path.split('/')[2];
      if (subPath === 'favorites') {
        newPage = { name: 'favorites' };
      } else if (subPath === 'statistics') {
        newPage = { name: 'statistics' };
      } else if (subPath === 'settings') {
        newPage = { name: 'settings' };
      } else if (subPath === 'plan') {
        newPage = { name: 'plan' };
        setNavVisible(true);
      } else {
        newPage = { name: 'profile' };
      }
      setNavVisible(path === '/profile');
    } else if (path === '/profile') {
      newPage = { name: 'profile' };
      setNavVisible(true);
    } else {
      newPage = { name: 'home' };
    }
    
    setPageHistory(prev => [...prev, currentPage]);
    setCurrentPage(newPage);
  };

  const handleBack = () => {
    if (pageHistory.length > 0) {
      const previous = pageHistory[pageHistory.length - 1];
      setPageHistory(prev => prev.slice(0, -1));
      setCurrentPage(previous);
      
      if (previous.name === 'home' || previous.name === 'colleges' || 
          previous.name === 'plan' || previous.name === 'tools' || 
          previous.name === 'profile') {
        setNavVisible(true);
      }
    } else {
      handleNavigate('/');
    }
  };

  const renderPage = () => {
    switch (currentPage.name) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'colleges':
        return <CollegeList onNavigate={handleNavigate} />;
      case 'college-detail':
        return (
          <CollegeDetail
            id={currentPage.params?.id as number}
            onNavigate={handleNavigate}
            onBack={handleBack}
          />
        );
      case 'plan':
        return <StudyPlan onNavigate={handleNavigate} />;
      case 'create-plan':
        return <CreatePlan onNavigate={handleNavigate} onBack={handleBack} />;
      case 'plan-detail':
        return (
          <PlanDetail
            id={currentPage.params?.id as number}
            onBack={handleBack}
          />
        );
      case 'tools':
        return <Tools onNavigate={handleNavigate} />;
      case 'calculator':
        return <ScoreCalculator onNavigate={handleNavigate} onBack={handleBack} />;
      case 'guide':
        return <ExamGuide onBack={handleBack} />;
      case 'experiences':
        return <Experiences onNavigate={handleNavigate} />;
      case 'article-detail':
        return (
          <ArticleDetail
            id={currentPage.params?.id as number}
            onBack={handleBack}
          />
        );
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;
      case 'favorites':
        return <Favorites onNavigate={handleNavigate} onBack={handleBack} />;
      case 'statistics':
        return <Statistics onBack={handleBack} />;
      case 'settings':
        return <Settings onBack={handleBack} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-lg mx-auto relative">
      {renderPage()}
      {navVisible && <Navigation current={currentPage.name} onNavigate={handleNavigate} />}
    </div>
  );
}
