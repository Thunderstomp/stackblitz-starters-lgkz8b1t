'use client';  // Important for client-side SDK

import { useEffect } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';

export default function Home() {
  useEffect(() => {
    // Call this once the app is ready to show content
    sdk.actions.ready().catch(console.error);
  }, []);

  return (
    <main style={{ height: '100vh', background: 'black', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1>Pac-Man Mini App</h1>
      <p>Ready! Edit me to add the game canvas.</p>
      {/* Your Canvas game will go here */}
      <canvas
  ref={(canvas) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear & draw black background
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Pac-Man (yellow circle mouth open)
    ctx.fillStyle = 'yellow';
    ctx.beginPath();
    ctx.arc(200, 200, 30, 0.2 * Math.PI, 1.8 * Math.PI);  // Mouth open
    ctx.lineTo(200, 200);
    ctx.fill();

    // Add simple text
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Use arrow keys to move (coming soon)', 50, 350);
  }}
  width={400}
  height={400}
  style={{ border: '2px solid lime', background: 'black' }}
/>
    </main>
  );
}