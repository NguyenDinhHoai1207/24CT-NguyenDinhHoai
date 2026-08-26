import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardTab } from './components/DashboardTab';
import { CrudTab } from './components/CrudTab';
import { AnalyticsTab } from './components/AnalyticsTab';
import { ProfileTab } from './components/ProfileTab';
import { ItemModal } from './components/ItemModal';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';
import { 
  fetchItems, createItem, updateItem, deleteItem, 
  resetItemsToDefault, checkHealth 
} from './services/api';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard'); // 'dashboard', 'crud', 'analytics', 'profile'
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState('local');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [toast, setToast] = useState(null);

  // Modals
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [userEmail, setUserEmail] = useState('');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Load items from backend
  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetchItems();
      if (res && res.data) {
        setItems(res.data);
        setDbStatus(res.storage === 'mongodb' ? 'mongodb' : 'local');
      }
    } catch (err) {
      console.warn('API fetch items error:', err);
      showToast('Không thể kết nối API máy chủ, đang dùng dữ liệu dự phòng.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // CRUD Handlers
  const handleSaveItem = async (formData) => {
    try {
      if (editingItem) {
        const res = await updateItem(editingItem._id, formData);
        setItems((prev) => prev.map((it) => (it._id === editingItem._id ? res.data : it)));
        showToast('Cập nhật bản ghi thành công!', 'success');
      } else {
        const res = await createItem(formData);
        setItems((prev) => [res.data, ...prev]);
        showToast('Thêm bản ghi mới thành công!', 'success');
      }
      setIsItemModalOpen(false);
      setEditingItem(null);
    } catch (err) {
      showToast(`Lỗi: ${err.message}`, 'error');
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bản ghi này?')) {
      try {
        await deleteItem(id);
        setItems((prev) => prev.filter((it) => it._id !== id));
        showToast('Đã xóa bản ghi thành công!', 'info');
      } catch (err) {
        showToast(`Lỗi khi xóa: ${err.message}`, 'error');
      }
    }
  };

  const handleQuickToggleStatus = async (item) => {
    const nextStatus = item.status === 'Completed' ? 'In Progress' : item.status === 'In Progress' ? 'Pending' : 'Completed';
    try {
      const res = await updateItem(item._id, { ...item, status: nextStatus });
      setItems((prev) => prev.map((it) => (it._id === item._id ? res.data : it)));
      showToast(`Đã chuyển trạng thái sang "${nextStatus}"`, 'success');
    } catch (err) {
      showToast(`Lỗi: ${err.message}`, 'error');
    }
  };

  const handleResetData = async () => {
    if (window.confirm('Khôi phục toàn bộ dữ liệu mẫu ban đầu?')) {
      try {
        const res = await resetItemsToDefault();
        setItems(res.data || []);
        showToast('Đã khôi phục dữ liệu ban đầu!', 'success');
      } catch (err) {
        showToast(`Lỗi: ${err.message}`, 'error');
      }
    }
  };

  return (
    <div className={`flex h-screen w-screen overflow-hidden ${isDarkMode ? 'bg-[#060911] text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      
      {/* Left Sidebar */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        dbStatus={dbStatus}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <Header
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          onOpenAuth={(mode) => {
            setAuthMode(mode);
            setIsAuthModalOpen(true);
          }}
          userEmail={userEmail}
          onLogout={() => setUserEmail('')}
        />

        {/* Dynamic Tab Body */}
        <main className="flex-1 overflow-y-auto px-8 py-6">
          {currentTab === 'dashboard' && (
            <DashboardTab
              items={items}
              onNavigateTab={(tab) => setCurrentTab(tab)}
              onOpenAddItem={() => {
                setEditingItem(null);
                setIsItemModalOpen(true);
              }}
              onEditItem={(item) => {
                setEditingItem(item);
                setIsItemModalOpen(true);
              }}
              onDeleteItem={handleDeleteItem}
              onQuickToggleStatus={handleQuickToggleStatus}
            />
          )}

          {currentTab === 'crud' && (
            <CrudTab
              items={items}
              onOpenAddItem={() => {
                setEditingItem(null);
                setIsItemModalOpen(true);
              }}
              onEditItem={(item) => {
                setEditingItem(item);
                setIsItemModalOpen(true);
              }}
              onDeleteItem={handleDeleteItem}
              onQuickToggleStatus={handleQuickToggleStatus}
              onResetItems={handleResetData}
              isLoading={isLoading}
            />
          )}

          {currentTab === 'analytics' && (
            <AnalyticsTab items={items} />
          )}

          {currentTab === 'profile' && (
            <ProfileTab
              dbStatus={dbStatus}
              onResetData={handleResetData}
            />
          )}
        </main>

      </div>

      {/* Item Create / Edit Modal */}
      <ItemModal
        isOpen={isItemModalOpen}
        onClose={() => {
          setIsItemModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
        item={editingItem}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={setUserEmail}
        mode={authMode}
      />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}