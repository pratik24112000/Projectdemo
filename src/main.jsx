import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './app/store.jsx'
import React from 'react'
import {Provider} from 'react-redux'

const rootElement=document.getElementById('root')
const root=createRoot(rootElement)

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App/>
    </Provider>
  </React.StrictMode>
)


