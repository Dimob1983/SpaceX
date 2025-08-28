interface Launch {
    mission_name: string;
    rocket: { rocket_name: string };
    links: {
      mission_patch_small?: string;
      mission_patch?: string;
    };
    details?: string;
  }

  export default async function getData(): Promise<Launch[]> {
    try {
      const res = await fetch('https://api.spacexdata.com/v3/launches?launch_year=2020');
      if (!res.ok) {
        throw new Error(`Ошибка сети: ${res.status}`);
      }
      const data: Launch[] = await res.json();
      return data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
      throw new Error(message);
    }
  }