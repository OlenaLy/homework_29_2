import React from 'react';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';

import App from './App.jsx'
import './index.css'

const initialState = {
  todo:  {
    list: [],
  }
};
const reducer = (prevState = initialState, action) => {
  switch (action.type) {
    case 'ADD_TODO':
        return {
          ...prevState,
          todo: {
            ...prevState.todo,
            list: [...prevState.todo.list, action.payload],
            // count: state.count - 1
          },
      };
    default:
      return prevState;
      };
};


const store = createStore(reducer);

store.subscribe(() => {
  console.log('Store is update', store.getState());
  
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
        <App />
    </Provider>
  </StrictMode>
)
