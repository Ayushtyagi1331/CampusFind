import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api/items';

const emptyForm = {
  title: '', description: '', type: 'LOST',
  category: 'Other', location: '', eventDate: ''
};

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function loadItems() {
    try {
      const response = await axios.get(API, {
        params: filter === 'ALL' ? {} : { type: filter }
      });
      setItems(response.data);
      setMessage('');
    } catch {
      setMessage('Backend se connection nahi ho raha. Check that Express and MongoDB are running.');
    }
  }

  useEffect(() => { loadItems(); }, [filter]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      await axios.post(API, { ...form, eventDate: form.eventDate || null });
      setForm(emptyForm);
      setMessage('Your report has been submitted!');
      await loadItems();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Report submit nahi hua. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="navbar">
        <a className="logo" href="/">Campus<span>Find</span></a>
        <span className="nav-note">SMART CAMPUS LOST & FOUND</span>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">YOUR CAMPUS. YOUR COMMUNITY.</p>
          <h1>Lost something?<br /><span>Let's find it.</span></h1>
          <p className="intro">Report lost belongings, share found items, and help your campus community reunite with what matters.</p>
          <a className="cta" href="#report">Report an item <span>→</span></a>
        </section>

        <section className="layout">
          <div className="board">
            <div className="section-title">
              <div><p className="eyebrow">COMMUNITY BOARD</p><h2>Recent reports</h2></div>
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="ALL">All reports</option>
                <option value="LOST">Lost items</option>
                <option value="FOUND">Found items</option>
              </select>
            </div>

            {message && <div className="message">{message}</div>}
            <div className="cards">
              {items.length === 0 && <div className="empty">No reports yet. Add the first report using the form.</div>}
              {items.map(item => (
                <article className="item-card" key={item._id}>
                  <span className={`pill ${item.type.toLowerCase()}`}>{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description || 'No extra description provided.'}</p>
                  <div className="meta">{item.category} · {item.location || 'Location not specified'}</div>
                  <small>{item.eventDate ? new Date(item.eventDate).toLocaleDateString() : 'Date not specified'} · {item.status}</small>
                </article>
              ))}
            </div>
          </div>

          <form className="form-card" id="report" onSubmit={handleSubmit}>
            <p className="eyebrow">HELP YOUR CAMPUS</p>
            <h2>Post a report</h2>
            <label>Report type
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="LOST">I lost an item</option>
                <option value="FOUND">I found an item</option>
              </select>
            </label>
            <label>Item name *
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Black wallet" required />
            </label>
            <label>Category
              <select name="category" value={form.category} onChange={handleChange}>
                <option>Other</option><option>ID Card</option><option>Electronics</option>
                <option>Books</option><option>Wallet</option><option>Keys</option><option>Clothing</option>
              </select>
            </label>
            <label>Location
              <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Central Library" />
            </label>
            <label>Date lost/found
              <input type="date" name="eventDate" value={form.eventDate} onChange={handleChange} />
            </label>
            <label>Description
              <textarea name="description" value={form.description} onChange={handleChange} rows="3" placeholder="Describe the item..."></textarea>
            </label>
            <button disabled={loading}>{loading ? 'Submitting...' : 'Submit report'} <span>→</span></button>
          </form>
        </section>
      </main>
      <footer>CampusFind · Making campus life a little easier.</footer>
    </div>
  );
}
