import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import vid1 from '../Videos/video1.mp4';
import vid2 from '../Videos/video2.mp4';
import vid3 from '../Videos/video3.mp4';
import vid4 from '../Videos/video4.mp4';
import vid5 from '../Videos/video5.mp4';
import { AnimateIn } from './AnimateIn.jsx';

const videos = [vid1, vid2, vid3, vid4, vid5];

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Videos() {
  return (
   <AnimateIn direction="up" delay={0.1}>
    <div id="videos" style={{ textAlign: 'center', marginBottom: 56 }}/>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 14px', marginBottom: 16,
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Videos
              </span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Mira nuestros trabajos recientes</h2>
              <div className="gold-divider" style={{ margin: '24px auto 0' }} />
          </div>
         
          <section style={{ maxWidth: 960, margin: '0 auto' }}  >
            <VideoGrid videos={videos} />
          </section>
  </AnimateIn>
  
  );
}

function VideoGrid({ videos }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
    >
      {videos.map((src, index) => (
        <VideoTile key={index} src={src} index={index} />
      ))}
    </motion.div>
  );
}

function VideoTile({ src, index }) {
  const vRef = useRef(null);
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      onMouseEnter={() => {
        setHover(true);
        vRef.current?.play();
      }}
      onMouseLeave={() => {
        setHover(false);
        if (vRef.current) {
          vRef.current.pause();
          vRef.current.currentTime = 0;
        }
      }}
      whileHover={{ scale: 1.03, y: -5, zIndex: 10, boxShadow: '0 20px 50px rgba(0,0,0,.18), 0 0 25px rgba(29,111,242,.12)' }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.22 }}
      style={{
        position: 'relative',
        borderRadius: 18,
        overflow: 'hidden',
        aspectRatio: '9 / 16',
        border: '1px solid rgba(255,255,255,0.12)',
        cursor: 'pointer',
        background: '#070b14',
      }}
    >
      <video
        ref={vRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      <motion.div
        animate={{ opacity: hover ? 0.08 : 0.34 }}
        transition={{ duration: 0.2 }}
        style={{ position: 'absolute', inset: 0, background: 'rgba(7,11,20,1)' }}
      />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div
          animate={{ scale: hover ? 1.15 : 1, background: hover ? 'rgba(29,111,242,.55)' : 'rgba(255,255,255,.14)' }}
          transition={{ duration: 0.2 }}
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Play size={18} color="#fff" />
        </motion.div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          background: 'rgba(7,11,20,.75)',
          backdropFilter: 'blur(8px)',
          borderRadius: 8,
          padding: '4px 9px',
          fontSize: 11,
          color: '#e8eef7',
          fontWeight: 700,
        }}
      >
        #{index + 1}
      </div>
    </motion.div>
    
  );
}
