import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { aboutAPI } from '../services/api';

const About = () => {
  const [description, setDescription] = useState('');
  const [editedDescription, setEditedDescription] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchDescription();
  }, []);

  const fetchDescription = async () => {
    try {
      setLoading(true);
      const data = await aboutAPI.get();
      setDescription(data.description);
      setEditedDescription(data.description);
    } catch (err) {
      setError('Failed to load description');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditedDescription(description);
    setError('');
    setSuccess('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedDescription(description);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    if (!editedDescription.trim()) {
      setError('Description cannot be empty');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    try {
      await aboutAPI.update(editedDescription);
      setDescription(editedDescription);
      setIsEditing(false);
      setSuccess('Description updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data || 'Failed to update description');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '30px' }}>About URL Shortener</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Algorithm Description</h2>
        
        {!isEditing ? (
          <>
            <div style={{ 
              padding: '20px', 
              backgroundColor: '#f9fafb', 
              borderRadius: '5px',
              minHeight: '200px',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.6'
            }}>
              {description || 'No description available yet.'}
            </div>
            
            {isAdmin() && (
              <button
                onClick={handleEdit}
                className="btn btn-primary"
                style={{ marginTop: '20px' }}
              >
                Edit Description
              </button>
            )}
          </>
        ) : (
          <form onSubmit={handleSave}>
            <div className="form-group">
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                rows="15"
                style={{ 
                  width: '100%', 
                  padding: '15px',
                  fontSize: '15px',
                  lineHeight: '1.6',
                  fontFamily: 'inherit'
                }}
                placeholder="Enter the description of your URL shortening algorithm..."
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="btn btn-secondary"
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Information Card */}
      <div className="card" style={{ marginTop: '20px', backgroundColor: '#eff6ff' }}>
        <h3 style={{ marginBottom: '15px', color: '#1e40af' }}>How It Works</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Enter any long URL into the system</li>
          <li>The system generates a unique short code</li>
          <li>Access the original URL using the short code</li>
          <li>Track who created each short URL and when</li>
          <li>Manage and delete your own shortened URLs</li>
        </ul>
        
        {isAdmin() && (
          <div style={{ 
            marginTop: '15px', 
            padding: '10px', 
            backgroundColor: '#fef3c7', 
            borderRadius: '5px',
            border: '1px solid #fcd34d'
          }}>
            <strong>Admin Note:</strong> You can edit the algorithm description above to explain your implementation to users.
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
