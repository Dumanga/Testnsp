import Header from './components/Header';
import Layout from './components/Layout';

import Welcome from './screens/Welcome';
import Language from './screens/Language';
import Instructions from './screens/Instructions';
import Leaderboard from './screens/Leaderboard';
import GamePlay from './screens/GamePlay';
import Win from './screens/WinScreen';
import Lose from './screens/LoseScreen';
import Error from './screens/Error';

function App() {
  return (
    <Layout>
      <Header />
      <Welcome />
      {/* <Language /> */}
      {/* <Instructions /> */}
      {/* <Leaderboard /> */}
      {/* <GamePlay /> */}
      {/* <Win /> */}
      {/* <Lose /> */}
      {/* <Error /> */}
    </Layout>
  )
}

export default App
