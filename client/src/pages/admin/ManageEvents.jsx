
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

import {
  getEventsAPI,
  deleteEventAPI
} from '../../api/eventAPI';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchEvents = async () => {
    try {
      const response = await getEventsAPI();
      setEvents(response.data.events || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to fetch events'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this event?'
    );

    if (!confirmed) return;

    setDeletingId(eventId);

    try {
      await deleteEventAPI(eventId);

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== eventId)
      );

      toast.success('Event deleted successfully!');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to delete event'
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <p className="text-center py-10">Loading events...</p>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Events
          </h1>

          <p className="text-gray-600 mt-2">
            Create and manage your events.
          </p>
        </div>

        <Link
          to="/admin/events/create"
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={20} />
          Add Event
        </Link>
      </div>

      {events.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-800">
            No events available
          </h2>

          <p className="text-gray-600 mt-2">
            Create your first event to get started.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Event</th>
                <th className="p-4">Category</th>
                <th className="p-4">Location</th>
                <th className="p-4">Price</th>
                <th className="p-4">Available</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {events.map((event) => (
                <tr key={event._id} className="border-t">
                  <td className="p-4 font-medium">
                    {event.title}
                  </td>

                  <td className="p-4">{event.category}</td>
                  <td className="p-4">{event.location}</td>
                  <td className="p-4">₹{event.price}</td>
                  <td className="p-4">{event.availableTickets}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/admin/events/edit/${event._id}`}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit event"
                      >
                        <Pencil size={19} />
                      </Link>

                      <button
                        onClick={() => handleDelete(event._id)}
                        disabled={deletingId === event._id}
                        className="text-red-600 hover:text-red-800 disabled:opacity-50"
                        title="Delete event"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageEvents;
