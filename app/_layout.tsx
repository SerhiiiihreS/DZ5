// 1. Створити адаптивну картку профілю, де:
//    - у портретній орієнтації аватар зверху, текст знизу;
//    - у ландшафтній — аватар зліва, текст справа.
// 2. Реалізувати власний хук useOrientation(), який повертає 'portrait' або 'landscape' і використовувати його для зміни стилів або компонування.
import React from 'react';
import './globals.css';
import { useOrientation } from '../hooks/useOrientation';

export const metadata = {
  title: 'Profile Card',
  description: 'A responsive profile card with custom orientation hook',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orientation = useOrientation();

  return (
    <html lang="en">
      <body>
        <div className={`profile-card ${orientation}`}>
          {children}
        </div>
      </body>
    </html>
  );
}   

.profile-card {
  display: flex;
  border: 1px solid #ccc;
  padding: 16px;
  max-width: 400px;
  margin: auto;
}

.profile-card.portrait {
  flex-direction: column;
  align-items: center;
}

.profile-card.landscape {
  flex-direction: row;
  align-items: center;
}

.profile-card img {
  border-radius: 50%;
  width: 100px;
  height: 100px;
  margin-bottom: 16px;
}

.profile-card.landscape img {
  margin-right: 16px;
  margin-bottom: 0;
}

.profile-card .text {
  text-align: center;
}

.profile-card.landscape .text {
  text-align: left;
}
