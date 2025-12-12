'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Toggle } from '@/components/ui/toggle'
import FormInput from '@/components/form-input'
import FormSelect from '@/components/form-select'
import ResultCard from '@/components/result-card'

interface FormData {
  appr_yr: string
  tot_cost: string
  openspace: boolean
  housing: boolean
  recreation: boolean
  historic: boolean
  project_typ: string
  town: string
}

const MASSACHUSETTS_TOWNS = [
  'Abington',
  'Acton',
  'Acushnet',
  'Adams',
  'Agawam',
  'Alford',
  'Amesbury',
  'Amherst',
  'Andover',
  'Aquinnah',
  'Arlington',
  'Ashburnham',
  'Ashby',
  'Ashfield',
  'Ashland',
  'Athol',
  'Attleboro',
  'Auburn',
  'Avon',
  'Ayer',
  'Barnstable',
  'Barre',
  'Becket',
  'Bedford',
  'Belchertown',
  'Bellingham',
  'Belmont',
  'Berkley',
  'Berlin',
  'Bernardston',
  'Beverly',
  'Billerica',
  'Blackstone',
  'Blandford',
  'Bolton',
  'Boston',
  'Bourne',
  'Boxborough',
  'Boxford',
  'Boylston',
  'Braintree',
  'Brewster',
  'Bridgewater',
  'Brimfield',
  'Brockton',
  'Brookfield',
  'Brookline',
  'Buckland',
  'Burlington',
  'Cambridge',
  'Canton',
  'Carlisle',
  'Carver',
  'Charlemont',
  'Charlton',
  'Chatham',
  'Chelmsford',
  'Chelsea',
  'Cheshire',
  'Chester',
  'Chesterfield',
  'Chicopee',
  'Chilmark',
  'Clarksburg',
  'Clinton',
  'Cohasset',
  'Colrain',
  'Concord',
  'Conway',
  'Cummington',
  'Dalton',
  'Danvers',
  'Dartmouth',
  'Dedham',
  'Deerfield',
  'Dennis',
  'Dighton',
  'Douglas',
  'Dover',
  'Dracut',
  'Dudley',
  'Dunstable',
  'Duxbury',
  'East Bridgewater',
  'East Brookfield',
  'East Longmeadow',
  'Eastham',
  'Easthampton',
  'Easton',
  'Edgartown',
  'Egremont',
  'Erving',
  'Essex',
  'Everett',
  'Fairhaven',
  'Fall River',
  'Falmouth',
  'Fitchburg',
  'Florida',
  'Foxborough',
  'Framingham',
  'Franklin',
  'Freetown',
  'Gardner',
  'Georgetown',
  'Gill',
  'Gloucester',
  'Goshen',
  'Gosnold',
  'Grafton',
  'Granby',
  'Granville',
  'Great Barrington',
  'Greenfield',
  'Groton',
  'Groveland',
  'Hadley',
  'Halifax',
  'Hamilton',
  'Hampden',
  'Hancock',
  'Hanover',
  'Hanson',
  'Hardwick',
  'Harvard',
  'Harwich',
  'Hatfield',
  'Haverhill',
  'Hawley',
  'Heath',
  'Hingham',
  'Hinsdale',
  'Holbrook',
  'Holden',
  'Holland',
  'Holliston',
  'Holyoke',
  'Hopedale',
  'Hopkinton',
  'Hubbardston',
  'Hudson',
  'Hull',
  'Huntington',
  'Ipswich',
  'Kingston',
  'Lakeville',
  'Lancaster',
  'Lanesborough',
  'Lawrence',
  'Lee',
  'Leicester',
  'Lenox',
  'Leominster',
  'Leverett',
  'Lexington',
  'Leyden',
  'Lincoln',
  'Littleton',
  'Longmeadow',
  'Lowell',
  'Ludlow',
  'Lunenburg',
  'Lynn',
  'Lynnfield',
  'Malden',
  'Manchester-by-the-Sea',
  'Mansfield',
  'Marblehead',
  'Marion',
  'Marlborough',
  'Marshfield',
  'Mashpee',
  'Mattapoisett',
  'Maynard',
  'Medfield',
  'Medford',
  'Medway',
  'Melrose',
  'Mendon',
  'Merrimac',
  'Methuen',
  'Middleborough',
  'Middlefield',
  'Middleton',
  'Milford',
  'Millbury',
  'Millis',
  'Millville',
  'Milton',
  'Monroe',
  'Monson',
  'Montague',
  'Monterey',
  'Montgomery',
  'Mount Washington',
  'Nahant',
  'Nantucket',
  'Natick',
  'Needham',
  'New Ashford',
  'New Bedford',
  'New Braintree',
  'New Marlborough',
  'New Salem',
  'Newbury',
  'Newburyport',
  'Newton',
  'Norfolk',
  'North Adams',
  'North Andover',
  'North Attleborough',
  'North Brookfield',
  'North Reading',
  'Northampton',
  'Northborough',
  'Northbridge',
  'Northfield',
  'Norton',
  'Norwell',
  'Norwood',
  'Oak Bluffs',
  'Oakham',
  'Orange',
  'Orleans',
  'Otis',
  'Oxford',
  'Palmer',
  'Paxton',
  'Peabody',
  'Pelham',
  'Pembroke',
  'Pepperell',
  'Peru',
  'Petersham',
  'Phillipston',
  'Pittsfield',
  'Plainfield',
  'Plainville',
  'Plymouth',
  'Plympton',
  'Princeton',
  'Provincetown',
  'Quincy',
  'Randolph',
  'Raynham',
  'Reading',
  'Rehoboth',
  'Revere',
  'Richmond',
  'Rochester',
  'Rockland',
  'Rockport',
  'Rowe',
  'Rowley',
  'Royalston',
  'Russell',
  'Rutland',
  'Salem',
  'Salisbury',
  'Sandisfield',
  'Sandwich',
  'Saugus',
  'Savoy',
  'Scituate',
  'Seekonk',
  'Sharon',
  'Sheffield',
  'Shelburne',
  'Sherborn',
  'Shirley',
  'Shrewsbury',
  'Shutesbury',
  'Somerset',
  'Somerville',
  'South Hadley',
  'Southampton',
  'Southborough',
  'Southbridge',
  'Southwick',
  'Spencer',
  'Springfield',
  'Sterling',
  'Stockbridge',
  'Stoneham',
  'Stoughton',
  'Stow',
  'Sturbridge',
  'Sudbury',
  'Sunderland',
  'Sutton',
  'Swampscott',
  'Swansea',
  'Taunton',
  'Templeton',
  'Tewksbury',
  'Tisbury',
  'Tolland',
  'Topsfield',
  'Townsend',
  'Truro',
  'Tyngsborough',
  'Tyringham',
  'Upton',
  'Uxbridge',
  'Wakefield',
  'Wales',
  'Walpole',
  'Waltham',
  'Ware',
  'Wareham',
  'Warren',
  'Warwick',
  'Washington',
  'Watertown',
  'Wayland',
  'Webster',
  'Wellesley',
  'Wellfleet',
  'Wendell',
  'Wenham',
  'West Boylston',
  'West Bridgewater',
  'West Brookfield',
  'West Newbury',
  'West Springfield',
  'West Stockbridge',
  'West Tisbury',
  'Westborough',
  'Westfield',
  'Westford',
  'Westhampton',
  'Westminster',
  'Weston',
  'Westport',
  'Westwood',
  'Weymouth',
  'Whately',
  'Whitman',
  'Wilbraham',
  'Williamsburg',
  'Williamstown',
  'Wilmington',
  'Winchendon',
  'Winchester',
  'Windsor',
  'Winthrop',
  'Woburn',
  'Worcester',
  'Worthington',
  'Wrentham',
  'Yarmouth',
]

const PROJECT_TYPES = [
  'Open Space',
  'Housing',
  'Recreation',
  'Historic',
  'Mixed',
]

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    appr_yr: '',
    tot_cost: '',
    openspace: false,
    housing: false,
    recreation: false,
    historic: false,
    project_typ: '',
    town: '',
  })

  const [result, setResult] = useState<{ probability: number; message: string } | null>(null)

  const handleInputChange = (field: keyof Omit<FormData, 'openspace' | 'housing' | 'recreation' | 'historic'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleToggle = (field: 'openspace' | 'housing' | 'recreation' | 'historic') => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Simple calculation for demo purposes
    let probability = 0.5
    
    // Add points based on form inputs
    if (formData.appr_yr) {
      const year = parseInt(formData.appr_yr)
      if (year >= 2020) probability += 0.15
    }

    if (formData.tot_cost) {
      const cost = parseInt(formData.tot_cost)
      if (cost < 1000000) probability += 0.1
    }

    if (formData.openspace) probability += 0.05
    if (formData.housing) probability += 0.08
    if (formData.recreation) probability += 0.05
    if (formData.historic) probability += 0.06

    if (formData.project_typ === 'Mixed') probability += 0.1

    // Clamp between 0 and 1
    probability = Math.min(Math.max(probability, 0), 1)

    const percentProbability = Math.round(probability * 100)
    let message = ''

    if (percentProbability >= 80) {
      message = 'Excellent! This project is very likely to reach the finish line.'
    } else if (percentProbability >= 60) {
      message = 'Good chance! This project has a solid probability of completion.'
    } else if (percentProbability >= 40) {
      message = 'Moderate risk. Monitor key metrics closely.'
    } else {
      message = 'High risk. Consider reviewing project scope and timeline.'
    }

    setResult({ probability: percentProbability, message })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">CPA Finish Line Forecaster</h1>
          <p className="text-muted-foreground text-lg">Predict if a CPA project will reach the finish line.</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Card */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
                <CardDescription>Enter project information to forecast completion probability</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Approval Year */}
                  <FormInput
                    label="Approval Year"
                    placeholder="e.g., 2023"
                    helpText="Year project was approved"
                    value={formData.appr_yr}
                    onChange={(value) => handleInputChange('appr_yr', value)}
                    type="number"
                  />

                  {/* Total Project Cost */}
                  <FormInput
                    label="Total Project Cost (USD)"
                    placeholder="e.g., 500000"
                    helpText="Total budget in US dollars"
                    value={formData.tot_cost}
                    onChange={(value) => handleInputChange('tot_cost', value)}
                    type="number"
                  />

                  {/* Project Type */}
                  <FormSelect
                    label="Project Type"
                    value={formData.project_typ}
                    onChange={(value) => handleInputChange('project_typ', value)}
                    options={PROJECT_TYPES}
                    helpText="Primary category of the project"
                  />

                  {/* Town */}
                  <FormSelect
                    label="Town"
                    value={formData.town}
                    onChange={(value) => handleInputChange('town', value)}
                    options={MASSACHUSETTS_TOWNS}
                    helpText="Massachusetts town location"
                  />

                  {/* Toggle Switches */}
                  <div className="space-y-4 pt-2">
                    <h3 className="font-semibold text-foreground">Project Categories</h3>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-foreground">Open Space Project</p>
                        <p className="text-sm text-muted-foreground">Is this an open space initiative?</p>
                      </div>
                      <Toggle
                        pressed={formData.openspace}
                        onPressedChange={() => handleToggle('openspace')}
                        aria-label="Toggle open space"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-foreground">Housing Project</p>
                        <p className="text-sm text-muted-foreground">Is this a housing project?</p>
                      </div>
                      <Toggle
                        pressed={formData.housing}
                        onPressedChange={() => handleToggle('housing')}
                        aria-label="Toggle housing"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-foreground">Recreation Project</p>
                        <p className="text-sm text-muted-foreground">Is this a recreation project?</p>
                      </div>
                      <Toggle
                        pressed={formData.recreation}
                        onPressedChange={() => handleToggle('recreation')}
                        aria-label="Toggle recreation"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-foreground">Historic Preservation</p>
                        <p className="text-sm text-muted-foreground">Is this historic preservation?</p>
                      </div>
                      <Toggle
                        pressed={formData.historic}
                        onPressedChange={() => handleToggle('historic')}
                        aria-label="Toggle historic"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full mt-8 h-10">
                    Check Completion Chance
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Result Card */}
          <div>
            <ResultCard result={result} />
          </div>
        </div>
      </main>
    </div>
  )
}
