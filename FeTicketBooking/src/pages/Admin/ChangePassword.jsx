import React, { useState } from 'react';
import { toast } from 'react-toastify';
import authService from '../../services/auth.service';

const ChangePassword = () => {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (formData.newPassword !== formData.confirmNewPassword) {
            toast.error('Mật khẩu mới và xác nhận mật khẩu không khớp!');
            return;
        }

        if (formData.newPassword.length < 6) {
            toast.error('Mật khẩu mới phải có ít nhất 6 ký tự!');
            return;
        }

        try {
            setIsSubmitting(true);
            await authService.changePassword(formData);
            toast.success('Đổi mật khẩu thành công!');
            setFormData({
                currentPassword: '',
                newPassword: '',
                confirmNewPassword: ''
            });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Đổi mật khẩu thất bại. Vui lòng kiểm tra lại mật khẩu hiện tại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="admin-page-container" style={{ 
            minHeight: 'calc(100vh - 120px)', 
            background: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px'
        }}>
            <div style={{ 
                width: '100%', 
                maxWidth: '540px',
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.08)',
                padding: '48px',
                border: '1px solid #f1f5f9',
                boxSizing: 'border-box'
            }}>
                <div className="u-text-center u-m-b-40">
                    <h1 className="u-size-30 u-weight-800 u-color-slate-900 u-m-b-12">Bảo mật tài khoản</h1>
                    <p className="u-size-16 u-color-slate-500 u-weight-500">Cập nhật mật khẩu để bảo vệ hệ thống quản trị</p>
                </div>

                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                    <div className="u-flex-column u-gap-28">
                        {/* Mật khẩu hiện tại */}
                        <div className="u-flex-column u-gap-10" style={{ width: '100%' }}>
                            <label className="u-size-13 u-weight-700 u-color-slate-500 u-p-l-4" style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Mật khẩu hiện tại
                            </label>
                            <div style={{ position: 'relative', width: '100%' }}>
                                <div style={{ 
                                    position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)',
                                    color: '#94a3b8', zIndex: 2, display: 'flex'
                                }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                </div>
                                <input
                                    type="password"
                                    style={{ 
                                        width: '100%',
                                        height: '60px',
                                        padding: '0 20px 0 54px',
                                        borderRadius: '16px',
                                        border: '2px solid #eef2f6',
                                        fontSize: '16px',
                                        fontWeight: '500',
                                        color: '#1e293b',
                                        outline: 'none',
                                        transition: 'all 0.3s ease',
                                        backgroundColor: '#f8fafc',
                                        boxSizing: 'border-box',
                                        display: 'block'
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = '#1a3a8f';
                                        e.target.style.backgroundColor = '#ffffff';
                                        e.target.style.boxShadow = '0 0 0 5px rgba(26, 58, 143, 0.08)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = '#eef2f6';
                                        e.target.style.backgroundColor = '#f8fafc';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                    placeholder="••••••••"
                                    value={formData.currentPassword}
                                    onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Mật khẩu mới */}
                        <div className="u-flex-column u-gap-10" style={{ width: '100%' }}>
                            <label className="u-size-13 u-weight-700 u-color-slate-500 u-p-l-4" style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Mật khẩu mới
                            </label>
                            <div style={{ position: 'relative', width: '100%' }}>
                                <div style={{ 
                                    position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)',
                                    color: '#94a3b8', zIndex: 2, display: 'flex'
                                }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3L15.5 7.5z"></path></svg>
                                </div>
                                <input
                                    type="password"
                                    style={{ 
                                        width: '100%',
                                        height: '60px',
                                        padding: '0 20px 0 54px',
                                        borderRadius: '16px',
                                        border: '2px solid #eef2f6',
                                        fontSize: '16px',
                                        fontWeight: '500',
                                        color: '#1e293b',
                                        outline: 'none',
                                        transition: 'all 0.3s ease',
                                        backgroundColor: '#f8fafc',
                                        boxSizing: 'border-box',
                                        display: 'block'
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = '#1a3a8f';
                                        e.target.style.backgroundColor = '#ffffff';
                                        e.target.style.boxShadow = '0 0 0 5px rgba(26, 58, 143, 0.08)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = '#eef2f6';
                                        e.target.style.backgroundColor = '#f8fafc';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                    placeholder="Tối thiểu 6 ký tự"
                                    value={formData.newPassword}
                                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Xác nhận mật khẩu mới */}
                        <div className="u-flex-column u-gap-10" style={{ width: '100%' }}>
                            <label className="u-size-13 u-weight-700 u-color-slate-500 u-p-l-4" style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Xác nhận mật khẩu mới
                            </label>
                            <div style={{ position: 'relative', width: '100%' }}>
                                <div style={{ 
                                    position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)',
                                    color: '#94a3b8', zIndex: 2, display: 'flex'
                                }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>
                                </div>
                                <input
                                    type="password"
                                    style={{ 
                                        width: '100%',
                                        height: '60px',
                                        padding: '0 20px 0 54px',
                                        borderRadius: '16px',
                                        border: '2px solid #eef2f6',
                                        fontSize: '16px',
                                        fontWeight: '500',
                                        color: '#1e293b',
                                        outline: 'none',
                                        transition: 'all 0.3s ease',
                                        backgroundColor: '#f8fafc',
                                        boxSizing: 'border-box',
                                        display: 'block'
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = '#1a3a8f';
                                        e.target.style.backgroundColor = '#ffffff';
                                        e.target.style.boxShadow = '0 0 0 5px rgba(26, 58, 143, 0.08)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = '#eef2f6';
                                        e.target.style.backgroundColor = '#f8fafc';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                    placeholder="Nhập lại mật khẩu mới"
                                    value={formData.confirmNewPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmNewPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Nút bấm */}
                        <button
                            type="submit"
                            style={{ 
                                width: '100%',
                                height: '64px',
                                marginTop: '16px',
                                borderRadius: '16px',
                                border: 'none',
                                backgroundColor: '#1a3a8f',
                                color: '#ffffff',
                                fontSize: '18px',
                                fontWeight: '800',
                                cursor: 'pointer',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '12px',
                                boxShadow: '0 20px 40px -12px rgba(26, 58, 143, 0.4)'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor = '#16317a';
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(26, 58, 143, 0.5)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = '#1a3a8f';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 20px 40px -12px rgba(26, 58, 143, 0.4)';
                            }}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <div className="spinner-small" style={{ borderTopColor: '#ffffff' }}></div>
                            ) : (
                                <>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
                                    Cập nhật mật khẩu
                                </>
                            )}
                        </button>
                    </div>
                </form>

                <div className="u-text-center u-m-t-48">
                    <button 
                        onClick={() => window.history.back()}
                        style={{ 
                            border: 'none', 
                            background: 'none', 
                            cursor: 'pointer', 
                            color: '#94a3b8',
                            fontSize: '15px',
                            fontWeight: '700',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => e.target.style.color = '#1a3a8f'}
                        onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                        Quay lại Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChangePassword;
