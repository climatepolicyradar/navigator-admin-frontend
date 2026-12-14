import { familyHandlers } from './api/familyHandlers'
import { collectionHandlers } from './api/collectionHandlers'
import { eventHandlers } from './api/eventHandlers'
import { documentHandlers } from './api/documentHandlers'
import { configHandlers } from './api/configHandlers'
import { organisationHandlers } from './api/organisationHandlers'
import { subdivisionHandlers } from './api/subdivisionHandlers'
import { userHandlers } from './api/userHandlers'
import { corpusHandlers } from './api/corpusHandlers'
import { summaryHandlers } from './api/summaryHandlers'

export const handlers = [
  ...configHandlers,
  ...familyHandlers,
  ...collectionHandlers,
  ...eventHandlers,
  ...documentHandlers,
  ...organisationHandlers,
  ...subdivisionHandlers,
  ...userHandlers,
  ...corpusHandlers,
  ...summaryHandlers,
]
