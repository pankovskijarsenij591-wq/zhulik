'use client'
import LiquidChrome from './components/LiquidChrome';
import MagicBento from './components/MagicBento';
import UserForm from './components/UserForm';

export default function Home() {
  return (
    <main style={{ margin: 0, padding: 0, background: '#000000', width: '100%' }}>
    
      <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
        
        <LiquidChrome
          baseColor={[0.1, 0.1, 0.1]}
          speed={0.3}
          amplitude={0.3}
          interactive
        />

        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none' 
        }}>
          <h1 style={{ 
            color: '#ffffff', 
            fontSize: '4rem', 
            fontWeight: 'bold',
            textAlign: 'center',
            textShadow: '0 4px 20px rgba(0,0,0,0.6)', 
            margin: 0,
            fontFamily: 'sans-serif' 
          }}>
            Minecraft
          </h1>
        </div>
      </div>

      <div style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 20px 0px 20px',
        boxSizing: 'border-box',
        background: '#000000'
      }}>
        <h2 style={{
          color: '#ffffff',
          fontSize: '3rem',
          fontWeight: '600',
          letterSpacing: '0.1em',
          margin: 0,
          fontFamily: 'sans-serif',
          textTransform: 'uppercase',
          opacity: 0.9
        }}>
          Enchantment
        </h2>
      </div>

      <div style={{ 
        width: '100%', 
        minHeight: '0vh', 
        padding: '100px 40px', 
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#000000'
      }}>
        <div className='flex items-center justify-center' style={{ width: '200%', maxWidth: '1800px' }}> 
          <MagicBento 
            textAutoHide={true}
            enableStars
            enableSpotlight
            enableBorderGlow={true}
            enableTilt={false}
            enableMagnetism={false}
            clickEffect
            spotlightRadius={600} 
            particleCount={18}   
            glowColor="132, 0, 255"
            disableAnimations={false}
          />
        </div>
      </div>
      <UserForm></UserForm>
    </main>
    
  );
}