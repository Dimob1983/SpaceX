import { MantineProvider } from '@mantine/core'
import LaunchList from './components/LaunchList'

export default function App () {
    return (
        <MantineProvider>
        <LaunchList />
        </MantineProvider>
        
    )
}