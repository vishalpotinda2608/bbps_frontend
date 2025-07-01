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
    <div className="bg-white rounded-lg shadow-md p-4 animate-pulse">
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
      <div className="max-w-3xl mx-auto p-4">
        <div className="relative mb-4">
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            placeholder="Search notifications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          {isLoading ? (
            Array(10)
              .fill(0)
              .map((_, index) => <NotificationSkeleton key={`skeleton-${index}`} />)
          ) : filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div key={notification.id} className="mb-4">
                <div className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {!notification.isRead && (
                      <div className="h-3 w-3 bg-blue-500 rounded-full"></div>
                    )}
                    <div>
                      <p className="text-gray-800 font-medium">{notification.message}</p>
                      <p className="text-sm text-gray-500">{notification.timestamp}</p>
                    </div>
                  </div>
                  <span className={`text-sm ${notification.isRead ? 'text-gray-500' : 'text-blue-500'}`}>
                    {notification.isRead ? 'Read' : 'Unread'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="flex justify-center items-center h-[40vh]">
              <p className="text-gray-500">No notifications found</p>
            </div>
          )}
          {isLoadingMore && (
            <div className="mt-4">
              {Array(5)
                .fill(0)
                .map((_, index) => (
                  <NotificationSkeleton key={`more-skeleton-${index}`} />
                ))}
            </div>
          )}
          {hasMore && !isLoading && <div ref={loaderRef} className="h-10"></div>}
        </div>
      </div>
    </PageLayout>
  );
};

export default Notifications;