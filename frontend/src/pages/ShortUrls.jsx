import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { shortUrlsAPI } from '../services/api';

const ShortUrls = () => {
  const [urls, setUrls] = useState([]);
  const [newUrl, setNewUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const { user, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const fetchUrls = async () => {
    try {
      setLoading(true);
      const data = await shortUrlsAPI.getAll();
      setUrls(data);
      setError('');
    } catch (err) {
      setError('Failed to load URLs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleAddUrl = async (e) => {
    e.preventDefault();
    
    if (!newUrl.trim()) {
      setError('Please enter a URL');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const created = await shortUrlsAPI.create(newUrl);
      setUrls([created, ...urls]);
      setNewUrl('');
      setSuccess('URL shortened successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data || 'Failed to create short URL. It may already exist.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, createdByEmail) => {
    // Check permissions
    if (!isAdmin() && createdByEmail !== user?.email) {
      setError('You can only delete your own URLs');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this URL?')) {
      return;
    }

    try {
      await shortUrlsAPI.delete(id);
      setUrls(urls.filter(url => url.id !== id));
      setSuccess('URL deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete URL');
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/urls/${id}`);
  };

  const getShortUrl = (shortCode) => {
    return `${window.location.origin}/${shortCode}`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setSuccess('Short URL copied to clipboard!');
    setTimeout(() => setSuccess(''), 2000);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>URL Shortener</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {/* Add New URL Section - Only for authenticated users */}
      {isAuthenticated() && (
        <div className="card">
          <h2 style={{ marginBottom: '15px' }}>Add New URL</h2>
          <form onSubmit={handleAddUrl} style={{ display: 'flex', gap: '10px' }}>
            <input
              type="url"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="Enter URL to shorten (e.g., https://example.com)"
              style={{ flex: 1 }}
              required
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Shortening...' : 'Shorten URL'}
            </button>
          </form>
        </div>
      )}

      {/* URLs Table */}
      <div className="card">
        <h2 style={{ marginBottom: '15px' }}>Short URLs</h2>
        
        {urls.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280', padding: '20px' }}>
            No URLs yet. {isAuthenticated() && 'Add one above!'}
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Original URL</th>
                  <th>Short URL</th>
                  <th>Created By</th>
                  <th>Created Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {urls.map((url) => (
                  <tr key={url.id}>
                    <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <a href={url.originalUrl} target="_blank" rel="noopener noreferrer">
                        {url.originalUrl}
                      </a>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <code style={{ backgroundColor: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>
                          {url.shortCode}
                        </code>
                        <button
                          onClick={() => copyToClipboard(getShortUrl(url.shortCode))}
                          className="btn btn-secondary"
                          style={{ padding: '4px 8px', fontSize: '12px' }}
                          title="Copy to clipboard"
                        >
                          Copy
                        </button>
                      </div>
                    </td>
                    <td>{url.createdByEmail}</td>
                    <td>{new Date(url.createdDate).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {isAuthenticated() && (
                          <button
                            onClick={() => handleViewDetails(url.id)}
                            className="btn btn-secondary"
                            style={{ padding: '6px 12px', fontSize: '14px' }}
                          >
                            View
                          </button>
                        )}
                        {isAuthenticated() && (isAdmin() || url.createdByEmail === user?.email) && (
                          <button
                            onClick={() => handleDelete(url.id, url.createdByEmail)}
                            className="btn btn-danger"
                            style={{ padding: '6px 12px', fontSize: '14px' }}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShortUrls;
