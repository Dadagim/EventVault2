import { useQuery } from '@tanstack/react-query';
import EventCard from '../features/events/EventCard';
import { fetchEvents } from '../api/events';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';

export default function Home() {
    const { data: events, isLoading, isError, error } = useQuery({
        queryKey: ['events'],
        queryFn: fetchEvents,
    });

    if (isLoading) {
        return (
            <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => <Skeleton key={i} className="h-64" />)}
            </div>
        );
    }

    if (isError) {
        return <p className="text-red-500 p-4">Failed to load events: {error.message}</p>;
    }

    return (
        <div className="max-w-6xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">Discover Events</h1>
            {events.length === 0 ? (
                <EmptyState message="No events yet" />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {events.map((event) => <EventCard key={event.id} event={event} />)}
                </div>
            )}
        </div>
    );
}
