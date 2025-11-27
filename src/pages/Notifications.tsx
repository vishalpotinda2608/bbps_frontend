import PageLayout from '@/components/PageLayout';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock data generation
const generateRandomTimestamp = () => {
  const times = [
    '1 hour ago',
    '2 hours ago',
    '5 hours ago',
    '1 day ago',
    '2 days ago',
    '3 days ago',
    '1 week ago',
  ];
  return times[Math.floor(Math.random() * times.length)];
};

const messages = [
  (id) => `Invoice INV-${String(id).padStart(3, '0')} approved`,
  (id) => `Invoice INV-${String(id).padStart(3, '0')} overdue`,
  (id) => `Payment received for INV-${String(id).padStart(3, '0')}`,
  (id) => `Invoice INV-${String(id).padStart(3, '0')} sent to buyer`,
  (id) => `Invoice INV-${String(id).padStart(3, '0')} under review`,
];

const allNotifications = Array.from({ length: 500 }, (_, index) => ({
  id: `NOTIF-${String(index + 1).padStart(3, '0')}`,
  message: messages[Math.floor(Math.random() * messages.length)](index + 1),
  timestamp: generateRandomTimestamp(),
  isRead: Math.random() > 0.5,
}));

const NotificationSkeleton = () => (
  <div className="mb-4">
    <div className="bg-[#fff] rounded-lg shadow-md p-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-3 w-3 bg-gray-200 rounded-full"></div>
          <div>
            <div className="h-4 bg-gray-200 rounded w-48 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
        <div className="h-4 bg-gray-200 rounded w-16"></div>
      </div>
    </div>
  </div>
);

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);
  const navigate=useNavigate();

  const fetchNotifications = async (pageNum) => {
    try {
      console.log(`Fetching notifications page ${pageNum}`);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API delay
      const start = (pageNum - 1) * 10;
      const end = start + 10;
      return allNotifications.slice(start, end);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  };

  useEffect(() => {
    setIsLoading(true);
    setPage(1);
    setNotifications([]);
    setFilteredNotifications([]);
    setHasMore(true);
    const fetchInitialData = async () => {
      const data = await fetchNotifications(1);
      setNotifications(data);
      setFilteredNotifications(data);
      setHasMore(data.length === 10);
      setIsLoading(false);
    };
    const timer = setTimeout(fetchInitialData, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading && !isLoadingMore) {
          console.log('IntersectionObserver triggered, loading more...');
          setIsLoadingMore(true);
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 0.5, rootMargin: '100px' }
    );
    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [hasMore, isLoading, isLoadingMore]);

  useEffect(() => {
    if (page > 1) {
      const fetchMoreData = async () => {
        const data = await fetchNotifications(page);
        setNotifications((prev) => [...prev, ...data]);
        setFilteredNotifications((prev) => [...prev, ...data]);
        setHasMore(data.length === 10);
        setIsLoadingMore(false);
      };
      fetchMoreData();
    }
  }, [page]);

  useEffect(() => {
    const filtered = notifications.filter((notification) =>
      notification.message.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredNotifications(filtered);
  }, [notifications, searchTerm]);

  return (
    <PageLayout isHeader={true} isBottom={false} title='Notification' onBack={()=>navigate(-1)}>
    <div className="min-h-screen mt-12 p-4 sm:p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#fff] mb-2">Coming Soon 🚀</h1>
        </div>
      </div>
    </PageLayout>
  );
};

export default Notifications;