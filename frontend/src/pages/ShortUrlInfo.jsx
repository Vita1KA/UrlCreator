import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { shortUrlsAPI } from '../services/api';

const ShortUrlInfo = () => {
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    const fetchUrl = async () => {
      try {
        setLoading(true);
        const data = await shortUrlsAPI.getById(id);
        setUrl(data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError('URL not found');
        } else if (err.response?.status === 401) {
          setError('Please login to view this page');
          setTimeout(() => navigate('/login'), 2000);
        } else {
          setError('Failed to load URL details');
        }
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUrl();
  }, [id, navigate, isAuthenticated]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-message">{error}</div>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
      </div>
    );
  }

  if (!url) {
    return (
      <div className="container">
        <div className="error-message">URL not found</div>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
      </div>
    );
  }

  const getShortUrl = () => {
    return `${window.location.origin}/${url.shortCode}`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/" className="btn btn-secondary">← Back to URLs</Link>
      </div>

      <div className="card">
        <h1 style={{ marginBottom: '30px', color: '#2563eb' }}>Short URL Details</h1>
        
        <div style={{ display: 'grid', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              ID
            </label>
            <code style={{ 
              display: 'block', 
              padding: '10px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '5px',
              fontSize: '14px',
              wordBreak: 'break-all'
            }}>
              {url.id}
            </code>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              Original URL
            </label>
            <div style={{ 
              padding: '10px', 
              backgroundColor: '#f0f9ff', 
              borderRadius: '5px',
              border: '1px solid #bfdbfe'
            }}>
              <a 
                href={url.originalUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ wordBreak: 'break-all' }}
              >
                {url.originalUrl}
              </a>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              Short Code
            </label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <code style={{ 
                flex: 1,
                display: 'block', 
                padding: '10px', 
                backgroundColor: '#f3f4f6', 
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                {url.shortCode}
              </code>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              Short URL
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={getShortUrl()}
                readOnly
                style={{ flex: 1 }}
              />
              <button
                onClick={() => copyToClipboard(getShortUrl())}
                className="btn btn-primary"
              >
                Copy
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              Created By
            </label>
            <div style={{ 
              padding: '10px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '5px'
            }}>
              {url.createdByEmail}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              Created Date
            </label>
            <div style={{ 
              padding: '10px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '5px'
            }}>
              {new Date(url.createdDate).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortUrlInfo;
