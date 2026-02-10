'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="reservations" className="min-h-screen bg-secondary py-24 px-4 scroll-mt-16">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-light tracking-widest text-foreground mb-4">
            RESERVE
          </h2>
          <div className="w-20 h-px bg-accent mx-auto" />
          <p className="mt-6 text-muted-foreground">
            Secure your table for an unforgettable dining experience
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder=" "
                className="w-full bg-background text-foreground border-b border-border px-0 py-3 outline-none transition-colors hover:border-accent focus:border-accent peer"
              />
              <label
                htmlFor="name"
                className="absolute left-0 top-0 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-accent"
              >
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder=" "
                className="w-full bg-background text-foreground border-b border-border px-0 py-3 outline-none transition-colors hover:border-accent focus:border-accent peer"
              />
              <label
                htmlFor="email"
                className="absolute left-0 top-0 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-accent"
              >
                Email
              </label>
            </div>

            {/* Phone */}
            <div className="relative">
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder=" "
                className="w-full bg-background text-foreground border-b border-border px-0 py-3 outline-none transition-colors hover:border-accent focus:border-accent peer"
              />
              <label
                htmlFor="phone"
                className="absolute left-0 top-0 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-accent"
              >
                Phone
              </label>
            </div>

            {/* Date */}
            <div className="relative">
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full bg-background text-foreground border-b border-border px-0 py-3 outline-none transition-colors hover:border-accent focus:border-accent"
              />
              <label htmlFor="date" className="text-sm text-muted-foreground">
                Date
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            {/* Time */}
            <div className="relative">
              <select
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full bg-background text-foreground border-b border-border px-0 py-3 outline-none transition-colors hover:border-accent focus:border-accent appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  Select time
                </option>
                <option value="17:00">5:00 PM</option>
                <option value="17:30">5:30 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="18:30">6:30 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="19:30">7:30 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="20:30">8:30 PM</option>
                <option value="21:00">9:00 PM</option>
              </select>
              <label htmlFor="time" className="text-sm text-muted-foreground">
                Time
              </label>
            </div>

            {/* Guests */}
            <div className="relative">
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full bg-background text-foreground border-b border-border px-0 py-3 outline-none transition-colors hover:border-accent focus:border-accent appearance-none cursor-pointer"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="7">7 Guests</option>
                <option value="8">8 Guests</option>
              </select>
              <label htmlFor="guests" className="text-sm text-muted-foreground">
                Number of Guests
              </label>
            </div>
          </div>

          <div className="pt-8 flex justify-center">
            <Button
              type="submit"
              className="relative px-12 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-serif text-sm tracking-widest uppercase transition-all duration-300"
            >
              {submitted ? 'Reservation Received!' : 'Reserve Table'}
            </Button>
          </div>
        </form>

        {/* Info */}
        <div className="mt-16 pt-12 border-t border-border text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Call us directly for group reservations of 8 or more
          </p>
          <p className="text-accent font-serif text-lg">+1 (555) 123-4567</p>
        </div>
      </div>
    </section>
  );
}
