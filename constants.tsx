
import React from 'react';

export const COLORS = {
  primary: '#f97316', // Orange 500
  secondary: '#0ea5e9', // Sky 500
  accent: '#f43f5e', // Rose 500
  background: '#f8fafc',
};

export const ICONS = {
  Dog: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10 5.172C10 3.782 8.823 2.654 7.427 2.654c-1.396 0-2.573 1.128-2.573 2.518V13.5c0 .3.115.584.321.791.206.207.491.322.791.322.25 0 .493-.082.689-.232l2.345-1.78a.501.501 0 0 1 .61 0l2.345 1.78c.196.15.439.232.689.232.3 0 .585-.115.792-.322.206-.207.321-.491.321-.791V5.172c0-1.39-1.177-2.518-2.573-2.518-1.396 0-2.573 1.128-2.573 2.518V13.5"/>
      <path d="M14 17.5c0 1.933-1.567 3.5-3.5 3.5S7 19.433 7 17.5"/>
      <path d="M19.427 10.5c1.42 0 2.573 1.153 2.573 2.573v6.354c0 .3-.115.584-.321.791-.206.207-.491.322-.791.322-.25 0-.493-.082-.689-.232l-2.345-1.78a.501.501 0 0 0-.61 0l-2.345 1.78c-.196.15-.439.232-.689.232-.3 0-.585-.115-.792-.322a1.114 1.114 0 0 1-.321-.791v-6.354c0-1.42 1.153-2.573 2.573-2.573"/>
    </svg>
  ),
  Cat: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.45.69 2.1-.88 5.35-3.42 7.19a10.22 10.22 0 0 1 1.71 5.75c.31.25.75.25 1.06 0l.4-.31c.31-.25.75-.25 1.06 0a.75.75 0 0 1 0 1.06l-.4.31a2.25 2.25 0 0 1-3.18 0l-.13-.11c-.51 1.25-1.58 2.21-2.9 2.65-1.31.44-2.73.34-3.96-.28-1.23.62-2.65.72-3.96.28-1.32-.44-2.39-1.4-2.9-2.65l-.13.11a2.25 2.25 0 0 1-3.18 0l-.4-.31a.75.75 0 0 1 0-1.06c.31-.25.75-.25 1.06 0l.4.31c.31.25.75.25 1.06 0a10.22 10.22 0 0 1 1.71-5.75C2.61 8.16 1.04 4.91 1.73 2.81c1.39-.39 4.64.45 6.42 2.45.65-.17 1.33-.26 2-.26z"/>
    </svg>
  ),
  Search: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Plus: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  ),
  Logout: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
  ),
  Paw: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><circle cx="9" cy="16" r="2"/><path d="M9 16c-1.1 0-2 .9-2 2a4 4 0 0 0 4 4c1.1 0 2-.9 2-2a4 4 0 0 0-4-4Z"/></svg>
  ),
  Delete: (className: string) => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
  ),
  Bell: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
  ),
  Check: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"/></svg>
  ),
  Heart: (className: string) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  )
};
