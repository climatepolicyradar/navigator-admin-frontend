import { http, HttpResponse } from 'msw'

export const subdivisionHandlers = [
  http.get('*/v1/subdivisions', () => {
    return HttpResponse.json([
      { code: 'AA-1', name: 'Subdivision 1', country_alpha_3: 'AAA' },
      { code: 'BB-1', name: 'Subdivision 2', country_alpha_3: 'BBB' },
      { code: 'AF-BAL', name: 'Balkh', country_alpha_3: 'AFG' },
    ])
  }),
]
