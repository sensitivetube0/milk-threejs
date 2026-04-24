

export function FarmImage({ className, farmImageRef }: { className?: string, farmImageRef?: React.Ref<HTMLDivElement> }) {

    return(
        <div className=""ref={farmImageRef}>
    <picture>
        
  {/* 1. Large Monitors */}
  <source 
    srcSet="/farm-ultra.webp" 
    media="(min-width: 1921px)" 
    type="image/webp" 
  />

  {/* 2. Mobile (Vertical Crop) */}
  <source 
    srcSet="/farm-mobile.webp" 
    media="(max-width: 800px)" 
    type="image/webp" 
  />

  {/* 3. Default / Standard Desktop */}
  <img 
    src="/farm-desktop.webp" 
    alt="Fresh milk from Moo'ghna Milk farm"
    style={{ width: '100%', height: '100vh', objectFit: 'cover' }}
    loading="eager" 
    className={className} 
  />
</picture>
</div>
    )

}