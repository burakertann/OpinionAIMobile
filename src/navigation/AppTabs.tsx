// src/navigation/AppTabs.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BottomTabBar from '../components/common/BottomBar';
import { goToWelcome } from './NavigationHelper';

import HomeStack from '../stacks/HomeStack';
import CasesStack from '../stacks/CasesStack';
import ChatStack from '../stacks/ChatStack';
import ProfileStack from '../stacks/ProfileStack';
import PlanStack from '../stacks/PlanStack';

import HomeIcon from '../assets/svgs/home_icon.svg';
import CasesIcon from '../assets/svgs/saved_icon.svg';
import ChatIcon from '../assets/svgs/around_logo.svg';
import ProfileIcon from '../assets/svgs/person_icon.svg';
import PlanIcon from '../assets/svgs/plant_icon.svg';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      initialRouteName="ChatTab"
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const { state, navigation } = props;
        const activeKey = state.routeNames[state.index];
        
        return (
          <BottomTabBar
            tabs={[
              { 
                key: 'HomeTab', 
                label: 'Home', 
                Icon: HomeIcon,
                onPress: () => goToWelcome(navigation) // Special handler for HomeTab
              },
              { key: 'CasesTab', label: 'Cases', Icon: CasesIcon },
              { key: 'ProfileTab', label: 'Profil', Icon: ProfileIcon },
              { key: 'PlanTab', label: 'Plan', Icon: PlanIcon },
            ]}
            activeKey={activeKey}
            onTabPress={(key) => navigation.navigate(key)}
            CenterIcon={ChatIcon}
            onCenterPress={() => navigation.navigate('ChatTab')}
          />
        );
      }}
    >
      <>
        <Tab.Screen name="HomeTab" component={HomeStack} />
        <Tab.Screen name="CasesTab" component={CasesStack} />
        <Tab.Screen name="ChatTab" component={ChatStack} />
        <Tab.Screen name="ProfileTab" component={ProfileStack} />
        <Tab.Screen name="PlanTab" component={PlanStack} />
      </>
    </Tab.Navigator>
  );
}
