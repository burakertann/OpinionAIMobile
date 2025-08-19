// src/navigation/navigationHelpers.ts
import { CommonActions } from '@react-navigation/native';

export function getRootNav(navigation: any) {
  let nav: any = navigation;
  while (nav?.getParent?.()) nav = nav.getParent();
  return nav;
}

export function goToWelcome(navigation: any) {
  const root = getRootNav(navigation);
  root?.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: 'Auth', params: { screen: 'Welcome' } }],
    })
  );
}

export function enterApp(navigation: any) {
  const root = getRootNav(navigation);
  root?.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: 'App' }], // AppStack(Main->AppTabs) başlar
    })
  );
}
