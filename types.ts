import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  description?: string;
}

export interface ScheduleItem {
  day: string;
  hours: string;
}

export interface DoctorProfile {
  name: string;
  title: string;
  imageUrl: string;
  bio: string[];
  credentials: string[];
}