'use client'

import { useState } from 'react'

interface DesignIdea {
  id: number
  title: string
  description: string
  icon: string
  category: string
  product: string
  tags: string[]
  demand: 'High' | 'Medium'
  competition: 'Low' | 'Medium'
  tips: string[]
}

const designIdeas: DesignIdea[] = [
  {
    id: 1,
    title: 'Niche Hobby Minimalist Line Art',
    description: 'Simple line drawings of niche hobbies like ferret ownership, urban beekeeping, or vintage typewriter collecting. Clean, one-color designs that appeal to passionate communities.',
    icon: '🎨',
    category: 'Animals & Hobbies',
    product: 'All',
    tags: ['minimalist', 'line art', 'niche', 'hobby'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Target very specific hobby subreddits and Facebook groups',
      'Use clean single-color designs (easier to print, higher margins)',
      'Research obscure hobbies with 10k-100k enthusiasts',
      'Create series of related designs for collectors'
    ]
  },
  {
    id: 2,
    title: 'Retro Job Title Typography',
    description: 'Vintage 70s-style typography for specific professions: "Data Analyst Vibes", "Pediatric Nurse Energy", "HVAC Technician Life". Nostalgic aesthetic meets professional pride.',
    icon: '💼',
    category: 'Professional',
    product: 'T-Shirt',
    tags: ['retro', 'typography', 'profession', '70s'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Target LinkedIn groups and professional associations',
      'Use authentic 70s color palettes (burnt orange, mustard, teal)',
      'Focus on underserved professions (not just nurses/teachers)',
      'Add subtle profession-specific icons in the design'
    ]
  },
  {
    id: 3,
    title: 'Botanical Science Illustrations',
    description: 'Vintage botanical-style illustrations of specific plants (houseplants, succulents, herbs) with Latin names. Appeals to plant parents, biologists, and cottage core aesthetic lovers.',
    icon: '🌿',
    category: 'Nature',
    product: 'Poster',
    tags: ['botanical', 'vintage', 'scientific', 'plants'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Focus on trendy houseplants (Monstera, Pothos varieties)',
      'Include accurate Latin names for authenticity',
      'Use cream/beige backgrounds for vintage feel',
      'Target plant care communities and interior design enthusiasts'
    ]
  },
  {
    id: 4,
    title: 'Mental Health Affirmation Clouds',
    description: 'Soft, abstract cloud shapes with gentle affirmations for anxiety, ADHD, autism, or depression. Calming pastels with inclusive, neurodivergent-friendly messaging.',
    icon: '☁️',
    category: 'Wellness',
    product: 'Mug',
    tags: ['mental health', 'affirmation', 'calming', 'neurodivergent'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Use gentle, non-toxic positivity language',
      'Avoid cliché phrases; be authentic and specific',
      'Pastel colors: lavender, sage, soft pink, powder blue',
      'Target ADHD/autism support communities respectfully'
    ]
  },
  {
    id: 5,
    title: 'Regional Folklore Creatures',
    description: 'Illustrated cryptids and folklore creatures specific to US regions: Jersey Devil, Mothman, Jackalope, Fresno Nightcrawler. Stylized, not scary.',
    icon: '👹',
    category: 'Mythology',
    product: 'All',
    tags: ['folklore', 'cryptid', 'regional', 'illustration'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Research lesser-known regional cryptids',
      'Style: friendly/quirky, not horror',
      'Add region name or coordinates for authenticity',
      'Target paranormal enthusiasts and regional pride groups'
    ]
  },
  {
    id: 6,
    title: 'Grandmillennial Needlepoint Style',
    description: 'Faux needlepoint designs with witty, sarcastic phrases in ornate borders. Combines grandma aesthetic with Gen Z/Millennial humor.',
    icon: '🧵',
    category: 'Humor',
    product: 'Poster',
    tags: ['needlepoint', 'grandmillennial', 'humor', 'vintage'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Use cross-stitch or needlepoint texture effects',
      'Phrases like "Therapy is expensive, plants are cheap"',
      'Ornate floral borders in traditional colors',
      'Appeals to millennials who love thrifting/vintage'
    ]
  },
  {
    id: 7,
    title: 'Astronomy Coordinates & Dates',
    description: 'Star maps or constellation patterns for specific dates/locations: birth, wedding, first date. Personalized astronomy with minimal, elegant design.',
    icon: '⭐',
    category: 'Personalized',
    product: 'Poster',
    tags: ['astronomy', 'stars', 'personalized', 'minimalist'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Offer customization in product description',
      'Black background with white/gold stars',
      'Include coordinates and date in elegant font',
      'Market for anniversaries, weddings, new baby gifts'
    ]
  },
  {
    id: 8,
    title: 'Cozy Introvert Cottagecore',
    description: 'Illustrations of introverted activities: reading with cats, rainy window scenes, tea and books. Soft, comforting aesthetic for homebody culture.',
    icon: '📚',
    category: 'Lifestyle',
    product: 'Mug',
    tags: ['introvert', 'cottagecore', 'cozy', 'books'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Warm color palette: browns, greens, soft yellows',
      'Include elements: books, tea, cats, plants, rain',
      'Text optional or subtle',
      'Target bookstagram and cozy gaming communities'
    ]
  },
  {
    id: 9,
    title: 'Academic Subject Pun Designs',
    description: 'Clever visual puns for specific academic subjects: chemistry jokes with molecules, history puns with vintage elements, math jokes with geometric shapes.',
    icon: '🧪',
    category: 'Educational',
    product: 'T-Shirt',
    tags: ['academic', 'pun', 'science', 'humor'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Focus on underserved subjects (geology, linguistics, statistics)',
      'Visual pun + text for maximum appeal',
      'Target teachers and grad students',
      'Make it smart but not too obscure'
    ]
  },
  {
    id: 10,
    title: 'Minimalist National Park Topography',
    description: 'Simple topographic line art of specific national or state parks. Clean, modern aesthetic with park name and elevation lines.',
    icon: '⛰️',
    category: 'Outdoors',
    product: 'All',
    tags: ['topography', 'national parks', 'minimalist', 'outdoors'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Focus on lesser-known state parks (less competition)',
      'Single color on white or kraft paper background',
      'Include elevation marker and park name',
      'Target hiking and camping communities'
    ]
  },
  {
    id: 11,
    title: 'Pet Breed Silhouettes with Traits',
    description: 'Clean silhouettes of specific dog/cat breeds with personality traits listed: "Border Collie: Needs a job, always watching, herds everything".',
    icon: '🐕',
    category: 'Animals & Hobbies',
    product: 'T-Shirt',
    tags: ['pets', 'dogs', 'cats', 'breeds'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Focus on specific breeds, not generic "dog mom"',
      'Use accurate breed silhouettes',
      'List humorous but true personality traits',
      'Target breed-specific Facebook groups'
    ]
  },
  {
    id: 12,
    title: 'Vintage Field Guide Pages',
    description: 'Designs mimicking old naturalist field guides: mushrooms, birds, insects, fish. Aged paper texture with scientific illustration style.',
    icon: '🍄',
    category: 'Nature',
    product: 'Poster',
    tags: ['vintage', 'field guide', 'scientific', 'nature'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Aged cream/tan background',
      'Include scientific names and labels',
      'Focus on specific categories (poisonous mushrooms, native birds)',
      'Appeals to nature lovers and dark academia aesthetic'
    ]
  },
  {
    id: 13,
    title: 'Workout Milestone Charts',
    description: 'Progress tracker designs for specific fitness goals: marathon training, weightlifting PRs, yoga journey. Motivational and functional.',
    icon: '💪',
    category: 'Wellness',
    product: 'Poster',
    tags: ['fitness', 'tracker', 'motivation', 'goals'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Create fillable milestone designs',
      'Focus on specific sports/activities',
      'Bold, motivational color schemes',
      'Target fitness subreddits and running clubs'
    ]
  },
  {
    id: 14,
    title: 'Witchy Moon Phase Aesthetics',
    description: 'Moon phases with crystals, herbs, or tarot elements. Mystical but not overly dark. Appeals to modern witch/spiritual communities.',
    icon: '🌙',
    category: 'Mystical',
    product: 'All',
    tags: ['moon', 'witchy', 'mystical', 'spiritual'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Use accurate moon phase illustrations',
      'Add herbs, crystals, or constellation elements',
      'Deep blues, purples, gold accents',
      'Target WitchTok and spiritual wellness communities'
    ]
  },
  {
    id: 15,
    title: 'Neuroscience Brain Diagrams',
    description: 'Artistic interpretations of brain regions with functions labeled: "Where I store song lyrics vs. where I remember names". Humor meets science.',
    icon: '🧠',
    category: 'Educational',
    product: 'Mug',
    tags: ['neuroscience', 'brain', 'humor', 'science'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Use vintage anatomical illustration style',
      'Humorous but accurate labels',
      'Appeals to psychology students and neuroscience enthusiasts',
      'Can be adapted for ADHD/autism brain themes'
    ]
  },
  {
    id: 16,
    title: 'Specific Book Trope Designs',
    description: 'Designs for hyper-specific romance/fantasy tropes: "Grumpy Sunshine", "Found Family", "Enemies to Lovers". For BookTok generation.',
    icon: '💕',
    category: 'Books',
    product: 'T-Shirt',
    tags: ['books', 'tropes', 'romance', 'fantasy'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Use typography with subtle thematic elements',
      'Focus on trending BookTok tropes',
      'Aesthetic: romantic, fantasy-inspired colors',
      'Target BookTok and book Instagram communities'
    ]
  },
  {
    id: 17,
    title: 'Mid-Century Modern Geometric Patterns',
    description: 'Abstract geometric patterns in authentic 1950s-60s color palettes. Retro modern design for MCM furniture and decor enthusiasts.',
    icon: '🔶',
    category: 'Abstract',
    product: 'All',
    tags: ['mid-century', 'geometric', 'retro', 'pattern'],
    demand: 'High',
    competition: 'Medium',
    tips: [
      'Use period-accurate colors: teal, orange, chartreuse, brown',
      'Asymmetric geometric compositions',
      'Appeals to vintage furniture collectors',
      'Works well as repeating patterns'
    ]
  },
  {
    id: 18,
    title: 'Sourdough Starter Humor',
    description: 'Funny designs about sourdough baking culture: starter naming, feeding schedules, bread scoring. For pandemic hobby crowd that stuck with it.',
    icon: '🍞',
    category: 'Cooking',
    product: 'Mug',
    tags: ['sourdough', 'baking', 'humor', 'food'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Inside jokes about starter maintenance',
      'Vintage kitchen aesthetic',
      'Target sourdough Facebook groups and subreddits',
      'Can expand to other fermentation hobbies (kombucha, etc.)'
    ]
  },
  {
    id: 19,
    title: 'Birding "Life List" Species',
    description: 'Illustrations of specific "bucket list" birds for birdwatchers: Pileated Woodpecker, Painted Bunting, etc. Appeals to serious birding community.',
    icon: '🦜',
    category: 'Animals & Hobbies',
    product: 'All',
    tags: ['birds', 'birdwatching', 'nature', 'wildlife'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Use accurate species illustrations',
      'Include common and scientific names',
      'Watercolor or field guide style',
      'Target Audubon Society members and birding apps users'
    ]
  },
  {
    id: 20,
    title: 'Dungeon Master Campaign Tools',
    description: 'Designs for D&D Dungeon Masters: initiative trackers, quick reference charts, campaign planning templates. Functional and decorative.',
    icon: '🎲',
    category: 'Gaming',
    product: 'Poster',
    tags: ['D&D', 'tabletop', 'gaming', 'dungeon master'],
    demand: 'High',
    competition: 'Low',
    tips: [
      'Create actually useful reference tools',
      'Fantasy aesthetic with clean readability',
      'Target D&D subreddits and Discord servers',
      'Can be system-agnostic or 5e-specific'
    ]
  },
  {
    id: 21,
    title: 'Chronic Illness Awareness Ribbons',
    description: 'Artistic interpretations of awareness ribbons for specific chronic conditions (EDS, POTS, fibromyalgia) with empowering messages.',
    icon: '🎗️',
    category: 'Wellness',
    product: 'All',
    tags: ['chronic illness', 'awareness', 'health', 'support'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Research correct ribbon colors for conditions',
      'Empowering, not pitying language',
      'Partner with advocacy organizations',
      'Portion of proceeds to related charities (mention in listing)'
    ]
  },
  {
    id: 22,
    title: 'Library Science Dewey Decimal Jokes',
    description: 'Designs for librarians featuring Dewey Decimal humor, book mending, library card nostalgia. For the passionate librarian community.',
    icon: '📖',
    category: 'Professional',
    product: 'T-Shirt',
    tags: ['librarian', 'books', 'library', 'humor'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Inside jokes librarians will understand',
      'Vintage library card aesthetic',
      'Target library science programs and conferences',
      'Avoid negative stereotypes (shushing, etc.)'
    ]
  },
  {
    id: 23,
    title: 'Astronomy vs. Astrology Venn Diagram',
    description: 'Humorous Venn diagrams comparing related but different concepts: astronomy/astrology, weather/climate, data/information. Educational humor.',
    icon: '⭕',
    category: 'Educational',
    product: 'T-Shirt',
    tags: ['venn diagram', 'humor', 'science', 'comparison'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Choose comparisons that spark conversation',
      'Clean, minimal design',
      'Science communication communities',
      'Can be a series of different comparisons'
    ]
  },
  {
    id: 24,
    title: 'Retro Video Game Color Palettes',
    description: 'Color palette grids inspired by classic games: NES, Game Boy, Commodore 64. Minimalist, nostalgic, appeals to pixel art enthusiasts.',
    icon: '🎮',
    category: 'Gaming',
    product: 'Poster',
    tags: ['retro gaming', 'color palette', 'pixel art', 'nostalgia'],
    demand: 'Medium',
    competition: 'Low',
    tips: [
      'Use authentic system color limitations',
      'Label with system name and hex codes',
      'Target game dev and pixel art communities',
      'Works great as series or collection'
    ]
  }
]

export default function Home() {
  const [filteredIdeas, setFilteredIdeas] = useState<DesignIdea[]>([])
  const [category, setCategory] = useState<string>('All')
  const [product, setProduct] = useState<string>('All')

  const categories = ['All', ...Array.from(new Set(designIdeas.map(idea => idea.category)))]
  const products = ['All', 'T-Shirt', 'Mug', 'Poster']

  const generateIdeas = () => {
    let filtered = designIdeas

    if (category !== 'All') {
      filtered = filtered.filter(idea => idea.category === category)
    }

    if (product !== 'All') {
      filtered = filtered.filter(idea => idea.product === 'All' || idea.product === product)
    }

    // Shuffle and return all matching ideas
    const shuffled = [...filtered].sort(() => Math.random() - 0.5)
    setFilteredIdeas(shuffled)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🎨 Print-on-Demand Design Ideas</h1>
        <p>High-demand, low-competition concepts for Redbubble & TeePublic</p>
      </div>

      <div className="controls">
        <div className="filters">
          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="product">Product Type</label>
            <select
              id="product"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              {products.map(prod => (
                <option key={prod} value={prod}>{prod}</option>
              ))}
            </select>
          </div>
        </div>

        <button className="generate-btn" onClick={generateIdeas}>
          ✨ Generate Design Ideas
        </button>
      </div>

      {filteredIdeas.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💡</div>
          <h2>Ready to discover winning design ideas?</h2>
          <p>Click "Generate Design Ideas" to see high-demand, low-competition concepts</p>
        </div>
      ) : (
        <div className="ideas-grid">
          {filteredIdeas.map(idea => (
            <div key={idea.id} className="idea-card">
              <div className="idea-header">
                <span className="idea-icon">{idea.icon}</span>
                <h3 className="idea-title">{idea.title}</h3>
              </div>

              <p className="idea-description">{idea.description}</p>

              <div className="idea-tags">
                {idea.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <div className="idea-metrics">
                <div className="metric">
                  <div className="metric-label">Demand</div>
                  <div className={`metric-value ${idea.demand === 'High' ? 'high' : 'low'}`}>
                    {idea.demand}
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-label">Competition</div>
                  <div className={`metric-value ${idea.competition === 'Low' ? 'high' : 'low'}`}>
                    {idea.competition}
                  </div>
                </div>
              </div>

              <div className="idea-tips">
                <h4>💡 Marketing Tips:</h4>
                <ul>
                  {idea.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
