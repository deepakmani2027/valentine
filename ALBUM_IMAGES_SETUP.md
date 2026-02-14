# Album Images Integration Guide

## Quick Start - Integrate Your 10 Photos

Your album is ready to display the beautiful photos you've provided! Follow these simple steps:

### Step 1: Create Album Folder
```bash
mkdir -p public/album
```

### Step 2: Save Your Photos
Copy your 10 photos to `/public/album/` with these exact names:

```
public/
└── album/
    ├── photo1.jpg    (Anjali - "A Quick Snap From My Day")
    ├── photo2.jpg    (Deepak & Anjali - "Just a Wednesday")
    ├── photo3.jpg    (Monday - couple close-up)
    ├── photo4.jpg    (Sunday - temple/formal photo)
    ├── photo5.jpg    (Footstep - feet together)
    ├── photo6.jpg    (Snack - Anjali eating)
    ├── photo7.jpg    (Elevator - elevator selfie)
    └── photo8.jpg    (Extra photo - alternative shots)
```

### Step 3: Update the Component Code

Open `src/pages/Index.tsx` and find the `ValentineAlbumScreen` component (around line 245).

Update the `pages` array to reference the images:

```typescript
const pages = [
    {
      title: "Our Love Story",
      description: "A Book of Beautiful Moments",
      type: "cover",
      emoji: "💕",
    },
    {
      title: "A Quick Snap From My Day",
      caption: "Beautiful moments with you 💕",
      story: "A candid moment capturing your beautiful smile. This is the kind of moment I want to freeze in time forever. 📸💕",
      bgColor: "bg-gradient-to-br from-pink-200 to-rose-200",
      emoji: "💕",
      imageUrl: "/album/photo1.jpg",  // ← ADD THIS
    },
    {
      title: "Just a Wednesday",
      caption: "Every day feels like a celebration with you ✨",
      story: "Just a Wednesday with you, and it feels like the best day ever. Your presence makes every ordinary day extraordinary. ✨",
      bgColor: "bg-gradient-to-br from-purple-200 to-pink-200",
      emoji: "✨",
      imageUrl: "/album/photo2.jpg",  // ← ADD THIS
    },
    {
      title: "Monday Atmosphere",
      caption: "Even Mondays are special when I'm with you 💛",
      story: "Monday mornings with you are my favorite thing. You turn what could be a dreary day into something magical. 💛",
      bgColor: "bg-gradient-to-br from-yellow-200 to-orange-200",
      emoji: "💛",
      imageUrl: "/album/photo3.jpg",  // ← ADD THIS
    },
    {
      title: "Sunday Atmosphere",
      caption: "Sunday vibes with my forever person 💑",
      story: "Sundays with you are pure bliss. These are the moments I live for — just us, together, with nothing but love. 💑",
      bgColor: "bg-gradient-to-br from-orange-200 to-red-200",
      emoji: "💑",
      imageUrl: "/album/photo4.jpg",  // ← ADD THIS
    },
    {
      title: "Footstep Moments",
      caption: "Taking steps forward together 👣",
      story: "Walking through life with you, one step at a time. Every moment together is a step closer to forever. 👣",
      bgColor: "bg-gradient-to-br from-blue-200 to-purple-200",
      emoji: "👣",
      imageUrl: "/album/photo5.jpg",  // ← ADD THIS
    },
    {
      title: "Snack Time Love",
      caption: "Sweet moments, sweeter memories 🍪",
      story: "Sweet moments like these remind me why you're my favorite person. You make even the simplest things feel special. 🍪💕",
      bgColor: "bg-gradient-to-br from-amber-200 to-rose-200",
      emoji: "🍪",
      imageUrl: "/album/photo6.jpg",  // ← ADD THIS
    },
    {
      title: "Elevator Selfie",
      caption: "Elevating our love to new heights 📈",
      story: "Elevator moments, staircase dreams, and infinite love. We're elevating our love to heights I never thought possible. 📈",
      bgColor: "bg-gradient-to-br from-teal-200 to-green-200",
      emoji: "📈",
      imageUrl: "/album/photo7.jpg",  // ← ADD THIS
    },
    {
      title: "Forever & Always",
      description: "With all my love, Deepak 💕",
      type: "back-cover",
      emoji: "💕",
    },
  ];
```

### Step 4: Update the Rendering Logic

Find the page rendering section (around line 347) and update it to display images:

```typescript
{!page.type && (
  <div className="space-y-2 sm:space-y-3 w-full h-full flex flex-col justify-between py-2 sm:py-3">
    {page.imageUrl ? (
      <>
        <img 
          src={page.imageUrl} 
          alt={page.title}
          className="w-full h-24 sm:h-32 object-cover rounded-lg mb-2"
        />
        <div>
          <div className="text-4xl sm:text-5xl mb-2">{page.emoji}</div>
          <h2 className="font-romantic text-lg sm:text-2xl font-bold drop-shadow-lg">{page.title}</h2>
          <p className="text-xs sm:text-xs font-handwritten drop-shadow-lg mt-1">{page.caption}</p>
        </div>
      </>
    ) : (
      <>
        <div className="text-4xl sm:text-5xl mb-2">{page.emoji}</div>
        <h2 className="font-romantic text-lg sm:text-2xl font-bold drop-shadow-lg">{page.title}</h2>
        <p className="text-xs sm:text-xs font-handwritten drop-shadow-lg mt-1">{page.caption}</p>
      </>
    )}
    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 sm:p-3 flex-1 flex items-center min-h-16 sm:min-h-20">
      <p className="text-xs sm:text-xs leading-tight drop-shadow-lg">{page.story}</p>
    </div>
    <div className="flex justify-center gap-1 text-lg sm:text-xl">
      💕 ✨ 💕
    </div>
  </div>
)}
```

### Step 5: Build and Test

```bash
npm run build
npm run dev
```

Then navigate to: **Proposal → Yes → Envelope → Open with Love → View Our Album**

## Your Photo Mapping

| Page | Photo | Description |
|------|-------|-------------|
| 1 | photo1.jpg | Anjali's beautiful solo smile |
| 2 | photo2.jpg | Deepak & Anjali couple moment |
| 3 | photo3.jpg | Monday closeness moment |
| 4 | photo4.jpg | Sunday at temple - formal photo |
| 5 | photo5.jpg | Feet together - connection |
| 6 | photo6.jpg | Anjali eating - fun moment |
| 7 | photo7.jpg | Elevator selfie together |

## Image Requirements

- **Format**: JPG or PNG
- **Size**: 1-3 MB per image (larger images will slow down loading)
- **Orientation**: Portrait works best (9:12 ratio)
- **Quality**: High quality photos look best

## Optimize Images (Optional)

If images are large, compress them:

```bash
# Using imagemagick
convert photo1.jpg -quality 85 -resize 800x1200 album/photo1.jpg
```

## Album Features

✨ **What's Included:**
- Smooth page turning animations
- Responsive design (works on all devices)
- Progress bar showing your position
- Beautiful gradient backgrounds per page
- Emoji icons for each memory
- Heartfelt messages with photos
- Professional book-like experience

## Troubleshooting

**Images not showing?**
1. Check file paths are correct: `/album/photoX.jpg`
2. Make sure images are in `/public/album/` folder
3. Clear browser cache (Cmd+Shift+Del)
4. Rebuild: `npm run build`

**Images cut off?**
- Try different image orientations
- Ensure portrait orientation works best
- Adjust CSS `object-cover` if needed

**Slow loading?**
- Compress images (see Optimize section above)
- Use JPG format instead of PNG
- Reduce image resolution to 800x1200px

## Next Steps

1. ✅ Create `/public/album/` folder
2. ✅ Copy your 7 photos with correct names
3. ✅ Update `pages` array with `imageUrl` paths
4. ✅ Update rendering logic to display images
5. ✅ Run `npm run build`
6. ✅ Test in browser

Enjoy your beautiful interactive Valentine's Album! 💕✨

