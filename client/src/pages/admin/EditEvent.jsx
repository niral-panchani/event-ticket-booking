
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getEventByIdAPI, updateEventAPI } from '../../api/eventAPI';

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    date: '',
    price: '',
    totalTickets: '',
    image: ''
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await getEventByIdAPI(id);
        const event = response.data.event;

        setFormData({
          title: event.title || '',
          description: event.description || '',
          category: event.category || '',
          location: event.location || '',
          date: event.date
            ? new Date(event.date).toISOString().slice(0, 16)
            : '',
          price: event.price ?? '',
          totalTickets: event.totalTickets ?? '',
          image: event.image || ''
        });
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Failed to load event'
        );
        navigate('/admin/events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await updateEventAPI(id, {
        ...formData,
        price: Number(formData.price),
        totalTickets: Number(formData.totalTickets)
      });

      toast.success('Event updated successfully');
      navigate('/admin/events');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to update event'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading event...</p>;
  }

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Edit Event
      </h1>

      <p className="text-gray-500 mb-8">
        Update the event information below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm border space-y-5"
      >
        <div>
          <label className="block font-medium mb-2">Event Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select Category</option>
            {['Music', 'Sports', 'Technology', 'Education', 'Business', 'Other'].map(
              (category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Event Date</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-medium mb-2">
              Ticket Price
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Total Tickets
            </label>
            <input
              type="number"
              name="totalTickets"
              value={formData.totalTickets}
              onChange={handleChange}
              min="1"
              className={inputClass}
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Event Image URL
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="flex gap-4 pt-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Update Event'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/events')}
            className="bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditEvent;
