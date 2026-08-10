import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { formatDate } from '../../libs/formatter';

export default function EventCard({ event }) {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="h-40 bg-slate-100">
                {event.banner && <img src={event.banner} alt={event.name} className="w-full h-full object-cover" />}
            </div>
            <div className="p-4">
                <h3 className="font-semibold line-clamp-1">{event.name}</h3>
                <p className="text-sm text-slate-500">{event.event_type}</p>
                <div className="mt-2"><Badge color="green">{event.status}</Badge></div>
                <p className="text-sm mt-2">{event.venue?.name}</p>
                <p className="text-sm text-slate-500">{formatDate(event.start_time)}</p>
                <Button variant="primary" className="mt-4 w-full">Book</Button>
            </div>
        </div>
    );
}