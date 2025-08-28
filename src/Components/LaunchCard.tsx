import { Launch } from '../types/launches';
import './LaunchCard.scss';

interface LaunchCardProps {
  launch: Launch;
  onSelect: (launch: Launch) => void;
}

export default function LaunchCard({ launch, onSelect }: LaunchCardProps) {
  return (
    <div className="card">
      {launch.links?.mission_patch_small && (
        <div className="card__image">
          <img
            src={launch.links.mission_patch_small}
            alt={launch.mission_name}
          />
        </div>
      )}

      <div className="card__content">
        <h3 className="card__title">{launch.mission_name}</h3>
        <p className="card__subtitle">{launch.rocket?.rocket_name}</p>
      </div>

      <button className="card__button" onClick={() => onSelect(launch)}>
        See more
      </button>
    </div>
  );
}
