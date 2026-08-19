'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [token, setToken] = useState('');
  
  // Dashboard lists
  const [bookings, setBookings] = useState([]);
  const [relics, setRelics] = useState([]);
  
  // Artist form
  const [artistName, setArtistName] = useState('');
  const [artistBio, setArtistBio] = useState('');
  const [artistEmail, setArtistEmail] = useState('');
  const [artistLinkedin, setArtistLinkedin] = useState('');
  const [artistSuccessMsg, setArtistSuccessMsg] = useState('');

  // Relic form
  const [relicTitle, setRelicTitle] = useState('');
  const [relicDesc, setRelicDesc] = useState('');
  const [relicImageFile, setRelicImageFile] = useState(null);
  const [relicImageUrl, setRelicImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSavingRelic, setIsSavingRelic] = useState(false);
  const [relicSuccessMsg, setRelicSuccessMsg] = useState('');
  const [relicErrorMsg, setRelicErrorMsg] = useState('');

  // Authentication & Initial Load
  useEffect(() => {
    const storedToken = localStorage.getItem('elysium_token');
    if (!storedToken) {
      router.push('/admin');
      return;
    }
    setToken(storedToken);

    // Load initial dashboard lists
    async function loadDashboard() {
      try {
        // Load artist
        const artistRes = await fetch('/api/artist');
        if (artistRes.ok) {
          const artistData = await artistRes.json();
          setArtistName(artistData.name || '');
          setArtistBio(artistData.bio || '');
          setArtistEmail(artistData.email || '');
          setArtistLinkedin(artistData.linkedin || '');
        }

        // Load relics
        const relicsRes = await fetch('/api/relics');
        if (relicsRes.ok) {
          const relicsData = await relicsRes.json();
          setRelics(relicsData);
        }

        // Load bookings
        const bookingsRes = await fetch('/api/bookings');
        if (bookingsRes.ok) {
          const bookingsData = await bookingsRes.json();
          setBookings(bookingsData);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      }
    }
    loadDashboard();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('elysium_token');
    router.push('/');
  };

  // Artist Update Handler
  const handleArtistUpdate = async (e) => {
    e.preventDefault();
    setArtistSuccessMsg('');

    try {
      const res = await fetch('/api/artist', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: artistName,
          bio: artistBio,
          email: artistEmail,
          linkedin: artistLinkedin
        })
      });

      if (res.ok) {
        setArtistSuccessMsg('Artist bio grid updated successfully.');
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to update artist details.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating artist.');
    }
  };

  // WebP Upload Handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setRelicImageFile(file);
  };

  const triggerUpload = async () => {
    if (!relicImageFile) {
      setRelicErrorMsg('Please select a local image file first.');
      return;
    }

    setIsUploading(true);
    setRelicErrorMsg('');
    setRelicImageUrl('');

    const formData = new FormData();
    formData.append('file', relicImageFile);

    try {
      console.log('Uploading and compressing image on server...');
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (res.ok) {
        const data = await res.json();
        setRelicImageUrl(data.imageSecureUrl);
        setRelicSuccessMsg('Image optimized and compressed to WebP successfully!');
      } else {
        const err = await res.json();
        setRelicErrorMsg(err.error || 'Upload compression failed.');
      }
    } catch (err) {
      console.error(err);
      setRelicErrorMsg('Network upload error.');
    } finally {
      setIsUploading(false);
    }
  };

  // Add Relic Handler
  const handleAddRelic = async (e) => {
    e.preventDefault();
    if (!relicTitle || !relicDesc || !relicImageUrl) {
      setRelicErrorMsg('All relic parameters must be set. Ensure image is uploaded.');
      return;
    }

    setIsSavingRelic(true);
    setRelicSuccessMsg('');
    setRelicErrorMsg('');

    try {
      const res = await fetch('/api/relics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: relicTitle,
          description: relicDesc,
          imageSecureUrl: relicImageUrl
        })
      });

      if (res.ok) {
        const data = await res.json();
        setRelics(prev => [...prev, data.relic]);
        setRelicSuccessMsg(`Relic "${relicTitle}" successfully registered in database.`);
        setRelicTitle('');
        setRelicDesc('');
        setRelicImageUrl('');
        setRelicImageFile(null);
        // Clear file input manually
        const fileInput = document.getElementById('relic_file');
        if (fileInput) fileInput.value = '';
      } else {
        const err = await res.json();
        setRelicErrorMsg(err.error || 'Failed to save relic.');
      }
    } catch (err) {
      console.error(err);
      setRelicErrorMsg('Network database write error.');
    } finally {
      setIsSavingRelic(false);
    }
  };

  // Delete Relic Handler
  const handleDeleteRelic = async (id) => {
    if (!confirm('Are you sure you want to purge this Relic from the Vault database?')) return;

    try {
      const res = await fetch(`/api/relics?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        setRelics(prev => prev.filter(r => r.id !== id && r._id !== id));
      } else {
        alert('Failed to delete relic from database.');
      }
    } catch (err) {
      console.error(err);
      alert('Delete connection failed.');
    }
  };

  return (
    <div className="dashboard-container">
      {/* Background triangles */}
      <div className="geometric-bg" aria-hidden="true">
        <div className="triangle"></div>
        <div className="triangle" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="dashboard-header">
        <div>
          <h1>Elysium Vault Control Center</h1>
          <p style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.85rem', color: 'var(--accent)', marginTop: '0.2rem' }}>
            SECURE LINK COMPLETED. OPERATOR: ADMIN
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="/" target="_blank" className="btn-cyber">View Live Site</a>
          <button onClick={handleLogout} className="btn-cyber" style={{ color: '#ff5555', borderColor: '#ff5555' }}>Logout</button>
        </div>
      </div>

      <div className="dashboard-sections">
        {/* SECTION A: Manage Artist Details */}
        <section className="dashboard-section">
          <h2>Artist Node Parameters</h2>
          <form onSubmit={handleArtistUpdate} style={{ display: 'grid', gap: '1.2rem' }}>
            <div className="admin-form-grid">
              <div className="admin-field">
                <label htmlFor="art_name">Artist Name</label>
                <input 
                  id="art_name" 
                  type="text" 
                  value={artistName} 
                  onChange={(e) => setArtistName(e.target.value)} 
                  required
                />
              </div>
              <div className="admin-field">
                <label htmlFor="art_linkedin">LinkedIn URL</label>
                <input 
                  id="art_linkedin" 
                  type="text" 
                  value={artistLinkedin} 
                  onChange={(e) => setArtistLinkedin(e.target.value)} 
                  required
                />
              </div>
              <div className="admin-field full-col">
                <label htmlFor="art_bio">Artist Description / Bio</label>
                <textarea 
                  id="art_bio" 
                  value={artistBio} 
                  onChange={(e) => setArtistBio(e.target.value)} 
                  rows="3" 
                  style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(26,26,26,0.75)', border: '1px solid rgba(224,224,224,0.18)', color: 'var(--text)', borderRadius: '8px', fontFamily: 'inherit' }}
                  required
                />
              </div>
            </div>
            
            <div>
              <button type="submit" className="btn-cyber-gold">Sync Profile Matrix</button>
            </div>

            {artistSuccessMsg && (
              <div className="booking-message-banner success" style={{ marginTop: '0.5rem' }}>
                {artistSuccessMsg}
              </div>
            )}
          </form>
        </section>

        {/* SECTION B: Add Relic Core & Uploader */}
        <section className="dashboard-section">
          <h2>Register New Relic Core</h2>
          <div className="admin-form-grid">
            {/* Left side Form */}
            <form onSubmit={handleAddRelic} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div className="admin-field">
                <label htmlFor="relic_title">Relic Title</label>
                <input 
                  id="relic_title" 
                  type="text" 
                  placeholder="e.g. Relic Core #8"
                  value={relicTitle} 
                  onChange={(e) => setRelicTitle(e.target.value)} 
                  required
                />
              </div>
              
              <div className="admin-field">
                <label htmlFor="relic_desc">Description / Lore</label>
                <textarea 
                  id="relic_desc" 
                  placeholder="Describe its techno-dystopian traits..."
                  value={relicDesc} 
                  onChange={(e) => setRelicDesc(e.target.value)} 
                  rows="3"
                  style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(26,26,26,0.75)', border: '1px solid rgba(224,224,224,0.18)', color: 'var(--text)', borderRadius: '8px', fontFamily: 'inherit' }}
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="relic_url">Image Secure Destination URL</label>
                <input 
                  id="relic_url" 
                  type="text" 
                  placeholder="Generated URL will appear here..."
                  value={relicImageUrl} 
                  readOnly
                  style={{ opacity: 0.7, background: '#111' }}
                  required
                />
              </div>

              <div>
                <button type="submit" className="btn-cyber-gold" disabled={isSavingRelic || !relicImageUrl}>
                  {isSavingRelic ? 'RECORDING MATRIX...' : 'Register Relic Core'}
                </button>
              </div>
            </form>

            {/* Right side Upload Pipeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', padding: '1.5rem', background: 'rgba(26, 26, 26, 0.7)', border: '1px dashed var(--gold)', borderRadius: '10px' }}>
              <h3 style={{ fontFamily: "'Cinzel', serif", color: 'var(--gold)', fontSize: '1.1rem' }}>Local Asset WebP Upload Pipeline</h3>
              <p style={{ fontSize: '0.8rem', color: '#aaa', fontFamily: "'Orbitron', monospace", lineHeight: '1.4' }}>
                Pick a local high-resolution raw file (JPG/PNG). The server pipeline will ingest it, optimize/compress it, and convert it to WebP natively on-the-fly.
              </p>
              
              <div className="admin-field" style={{ marginTop: '0.5rem' }}>
                <input 
                  id="relic_file" 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ padding: '0.5rem 0' }}
                />
              </div>

              <button 
                type="button" 
                className="btn-cyber" 
                onClick={triggerUpload}
                disabled={isUploading || !relicImageFile}
              >
                {isUploading ? 'OPTIMIZING & COMPRESSING (.webp)...' : 'Upload & Compress to WebP'}
              </button>

              {relicImageUrl && (
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', color: '#39ff14', fontFamily: "'Orbitron', monospace", marginBottom: '0.5rem' }}>OPTIMIZATION SUCCESSFUL</p>
                  <img src={relicImageUrl} alt="Optimized Preview" style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--accent)', boxShadow: 'var(--glow)' }} />
                </div>
              )}
            </div>
          </div>

          {relicSuccessMsg && (
            <div className="booking-message-banner success" style={{ marginTop: '1.5rem' }}>
              {relicSuccessMsg}
            </div>
          )}

          {relicErrorMsg && (
            <div className="booking-message-banner error" style={{ marginTop: '1.5rem' }}>
              {relicErrorMsg}
            </div>
          )}
        </section>

        {/* SECTION C: Relics Grid Management */}
        <section className="dashboard-section">
          <h2>Active Eternal Relics Database ({relics.length})</h2>
          <div className="relics-admin-list">
            {relics.map((relic, i) => (
              <div key={relic.id || relic._id || i} className="relic-admin-card">
                <img src={relic.imageSecureUrl} alt={relic.title} className="relic-admin-img" />
                <div className="relic-admin-body">
                  <h4>{relic.title}</h4>
                  <p>{relic.description}</p>
                  <div className="relic-admin-actions">
                    <button 
                      type="button" 
                      className="btn-delete"
                      onClick={() => handleDeleteRelic(relic.id || relic._id)}
                    >
                      PURGE RELIC
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D: View Bookings Registry */}
        <section className="dashboard-section">
          <h2>Gallery Tour Registry logs ({bookings.length})</h2>
          <div className="bookings-table-wrapper">
            {bookings.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#888', padding: '2rem 0', fontFamily: "'Orbitron', monospace" }}>
                NO TOUR ENTRIES LINKED TO THE ARCHIVE.
              </p>
            ) : (
              <table className="bookings-table">
                <thead>
                  <tr>
                    <th>VISITOR</th>
                    <th>EMAIL NODE</th>
                    <th>PREFERRED CYCLE</th>
                    <th>SLOTS</th>
                    <th>RECORDED ON</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking, i) => (
                    <tr key={booking.id || booking._id || i}>
                      <td>{booking.name}</td>
                      <td>{booking.email}</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 'bold' }}>{booking.date}</td>
                      <td>{booking.slots}</td>
                      <td style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                        {booking.createdAt ? new Date(booking.createdAt).toLocaleString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
