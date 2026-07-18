import React, { useState, useEffect } from 'react';
import '../../assets/styles/AboutPages.css';
import officeService from '../../services/office.service';

const OfficeSystem = () => {
    const [offices, setOffices] = useState([]);
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("");
    const [activeOffice, setActiveOffice] = useState(null);
    const [loading, setLoading] = useState(true);
    const mapRef = React.useRef(null);

    useEffect(() => {
        const fetchOffices = async () => {
            try {
                const response = await officeService.getActiveOffices();
                const data = response.data;
                
                // Map API data to component structure
                const formattedOffices = data.map(office => ({
                    id: office.officeId,
                    city: office.provinceName,
                    name: office.officeName,
                    address: office.address,
                    phone: office.phoneNumber,
                    // If no mapUrl from API, we can use a placeholder or search link
                    mapUrl: `https://www.google.com/maps?q=${encodeURIComponent(office.address)}&output=embed`
                }));

                setOffices(formattedOffices);

                // Extract unique cities
                const uniqueCities = [...new Set(formattedOffices.map(o => o.city))].sort();
                setCities(uniqueCities);

                if (uniqueCities.length > 0) {
                    setSelectedCity(uniqueCities[0]);
                    const firstOffice = formattedOffices.find(o => o.city === uniqueCities[0]);
                    setActiveOffice(firstOffice);
                }
            } catch (error) {
                console.error("Error fetching offices:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOffices();
    }, []);

    const filteredOffices = offices.filter(office => office.city === selectedCity);

    const handleCityChange = (city) => {
        setSelectedCity(city);
        const newFiltered = offices.filter(office => office.city === city);
        if (newFiltered.length > 0) {
            setActiveOffice(newFiltered[0]);
        }
    };

    const handleOfficeClick = (office) => {
        setActiveOffice(office);
        if (window.innerWidth <= 1024) {
            mapRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    if (loading) {
        return (
            <div className="about-page minimal office-system-page">
                <div className="page-header">
                    <h1>Đang tải hệ thống văn phòng...</h1>
                </div>
            </div>
        );
    }

    if (offices.length === 0) {
        return (
            <div className="about-page minimal office-system-page">
                <div className="page-header">
                    <h1>Hệ Thống Văn Phòng</h1>
                </div>
                <div style={{ textAlign: 'center', padding: '50px' }}>
                    <p>Hiện chưa có thông tin văn phòng.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="about-page minimal office-system-page">
            <div className="page-header">
                <h1>Hệ Thống Văn Phòng</h1>
            </div>
            <div className="office-layout-container">
                <div className="office-sidebar">
                    <div className="sidebar-intro">
                        <div className="city-toggle-container">
                            {cities.map(city => (
                                <button 
                                    key={city}
                                    className={`city-btn ${selectedCity === city ? 'active' : ''}`}
                                    onClick={() => handleCityChange(city)}
                                >
                                    {city}
                                </button>
                            ))}
                        </div>
                        <p className="sidebar-hint">Chọn văn phòng để xem vị trí:</p>
                    </div>
                    <div className="office-list">
                        {filteredOffices.map((office) => (
                            <div
                                key={office.id}
                                className={`office-item-card ${activeOffice?.id === office.id ? 'active' : ''}`}
                                onClick={() => handleOfficeClick(office)}
                            >
                                <div className="office-item-header">
                                    <span className="city-label">{office.city}</span>
                                    <h3>{office.name}</h3>
                                </div>
                                <div className="office-item-body">
                                    <p>📍 {office.address}</p>
                                    <p>📞 {office.phone}</p>
                                    <div className="office-item-actions">
                                        <span className="view-map-link">📍 Xem bản đồ chỉ dẫn</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="office-map-view" ref={mapRef}>
                    <div className="map-wrapper">
                        {activeOffice && (
                            <iframe
                                src={activeOffice.mapUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title={activeOffice.name}
                            ></iframe>
                        )}
                    </div>
                    {activeOffice && (
                        <div className="map-info-overlay">
                            <h3>{activeOffice.name}</h3>
                            <p>{activeOffice.address}</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeOffice.address)}`}
                                target="_blank"
                                rel="noreferrer"
                                className="directions-btn"
                            >
                                Chỉ đường qua Google Maps
                            </a>
                        </div>
                    )}
                </div>
            </div>
            <div className="footer-closing-minimal">
                <p>Mọi thắc mắc quý khách vui lòng liên hệ hotline 1900 3088 để được hỗ trợ nhanh nhất.</p>
            </div>
        </div>
    );
};

export default OfficeSystem;
