import PageLayout from '@/components/PageLayout';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SEARCH_ICON } from '@/constants/images';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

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
  (id: number) => `Invoice INV-${String(id).padStart(3, '0')} approved`,
  (id: number) => `Invoice INV-${String(id).padStart(3, '0')} overdue`,
  (id: number) => `Payment received for INV-${String(id).padStart(3, '0')}`,
  (id: number) => `Invoice INV-${String(id).padStart(3, '0')} sent to buyer`,
  (id: number) => `Invoice INV-${String(id).padStart(3, '0')} under review`,
];

const allNotifications = Array.from({ length: 500 }, (_, index) => ({
  id: `NOTIF-${String(index + 1).padStart(3, '0')}`,
  message: messages[Math.floor(Math.random() * messages.length)](index + 1),
  timestamp: generateRandomTimestamp(),
  isRead: Math.random() > 0.5,
}));

const NotificationSkeleton = () => (
  <div className="mb-3">
    <Card className="p-4 rounded-[9px] w-full animate-pulse">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-2.5 w-2.5 bg-gray-200 rounded-full" />
          <div>
            <div className="h-4 bg-gray-200 rounded w-48 mb-2" />
            <div className="h-3 bg-gray-200 rounded w-24" />
          </div>
        </div>
        <div className="h-4 bg-gray-200 rounded w-12" />
      </div>
    </Card>
  </div>
);

const Notifications = () => {
  const [notifications, setNotifications] = useState<typeof allNotifications>([]);
  const [filteredNotifications, setFilteredNotifications] = useState<typeof allNotifications>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const fetchNotifications = async (pageNum: number) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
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
          setIsLoadingMore(true);
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 0.5, rootMargin: '100px' }
    );

    const loader = loaderRef.current;
    if (loader) {
      observer.observe(loader);
    }

    return () => {
      if (loader) {
        observer.unobserve(loader);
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
    <PageLayout
      isHeader={true}
      isBottom={false}
      title="Notification"
      onBack={() => navigate(-1)}
    >
      <div className="min-h-[calc(100vh-120px)] p-4 pt-4">
        <div className="relative mb-4">
          <div className="relative flex items-center bg-gray-50 border border-[#9A9CB2] rounded-[10px] overflow-hidden">
            <Input
              type="search"
              className="pl-4 pr-10 bg-transparent border-none focus:ring-0 focus:outline-none shadow-none"
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ boxShadow: 'none' }}
            />
            <img
              src={SEARCH_ICON}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 pointer-events-none"
              alt="search"
            />
          </div>
        </div>

        <div
          className="overflow-y-auto"
          style={{ maxHeight: 'calc(100vh - 200px)' }}
        >
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <NotificationSkeleton key={i} />
            ))
          ) : filteredNotifications.length === 0 ? (
            <div className="flex justify-center items-center h-[40vh]">
              <p className="text-gray-500">No notifications found</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div key={notification.id} className="mb-3">
                <Card className="p-4 rounded-[9px] w-full">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {!notification.isRead && (
                        <div className="mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 bg-[#13666B]" />
                      )}
                      {notification.isRead && (
                        <div className="mt-1.5 h-2.5 w-2.5 shrink-0" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-[#042A2F]">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.timestamp}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium shrink-0 ${
                        notification.isRead ? 'text-gray-500' : 'text-[#13666B]'
                      }`}
                    >
                      {notification.isRead ? 'Read' : 'Unread'}
                    </span>
                  </div>
                </Card>
              </div>
            ))
          )}

          {isLoadingMore && (
            <div className="mt-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <NotificationSkeleton key={`more-${i}`} />
              ))}
            </div>
          )}

          {hasMore && !isLoading && <div ref={loaderRef} className="h-10" />}
        </div>
      </div>
    </PageLayout>
  );
};

export default Notifications;
