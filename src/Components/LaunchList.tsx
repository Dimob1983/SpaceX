import { useEffect, useReducer } from 'react';
import { Launch } from '../types/launches';
import getData from './getData';
import LaunchCard from './LaunchCard';
import Modal from './Modal';

interface State {
  launches: Launch[];
  loading: boolean;
  selectedLaunch: Launch | null;
}

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Launch[] }
  | { type: 'FETCH_ERROR' }
  | { type: 'SELECT_LAUNCH'; payload: Launch }
  | { type: 'CLOSE_MODAL' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true };
    case 'FETCH_SUCCESS':
      return { ...state, launches: action.payload, loading: false };
    case 'FETCH_ERROR':
      return { ...state, loading: false };
    case 'SELECT_LAUNCH':
      return { ...state, selectedLaunch: action.payload };
    case 'CLOSE_MODAL':
      return { ...state, selectedLaunch: null };
    default:
      return state;
  }
}

export default function LaunchList() {
  const [state, dispatch] = useReducer(reducer, {
    launches: [],
    loading: true,
    selectedLaunch: null,
  });

  useEffect(() => {
    const fetchLaunches = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const data = await getData();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (err) {
        console.error(err);
        dispatch({ type: 'FETCH_ERROR' });
      }
    };
    fetchLaunches();
  }, []);

  const handleSelectLaunch = (launch: Launch) =>
    dispatch({ type: 'SELECT_LAUNCH', payload: launch });

  const handleCloseModal = () =>
    dispatch({ type: 'CLOSE_MODAL' });

  if (state.loading) return <div>Загрузка...</div>;

  return (
    <>
    <h1 style={{ textAlign: 'center', marginBottom: 24 }}>
      SpaceX Launches 2020
    </h1>
      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        }}
      >
        {state.launches.map((launch) => (
          <LaunchCard
            key={launch.mission_name}
            launch={launch}
            onSelect={handleSelectLaunch}
          />
        ))}
      </div>

      {state.selectedLaunch && (
        <Modal onClose={handleCloseModal}>
          <h2>{state.selectedLaunch.mission_name}</h2>
          <p>{state.selectedLaunch.rocket?.rocket_name}</p>
          <p>{state.selectedLaunch.details}</p>
        </Modal>
      )}
    </>
  );
}
