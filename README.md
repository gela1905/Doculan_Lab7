# Laboratory 7: React Native Input Components

This Expo app demonstrates `TextInput`, `Button`, `Pressable`, `Switch`,
`Alert`, and `FlatList`. The screen uses an indigo-and-coral color palette and
changes to a dark palette when Dark Mode is enabled.

The SHOW ALERT button uses React Native's native `Alert.alert()` on iOS and
Android. On web, it shows an equivalent in-app dialog because native alerts are
not available in React Native Web.

## Run the app

From the project folder, install dependencies and start Expo:

```powershell
npm install
npx expo start
```

Open the QR code with Expo Go on your phone, or use `npm run web` to preview it
in a browser. Capture screenshots of the normal screen, Dark Mode, and the
alert dialog for submission.

## Questions

**Q1. What is the difference between Button and Pressable? When would you choose Pressable?**

`Button` is a simple, platform-styled control with limited styling. `Pressable`
lets you fully customize the layout and appearance, including responding to its
pressed state. Choose `Pressable` when you need a custom-looking button or
pressed feedback.

**Q2. When would you use FlatList instead of ScrollView?**

Use `FlatList` for lists, especially when they may contain many items. It
renders visible items efficiently instead of rendering every item at once.
`ScrollView` is a better fit for a small amount of content that should all be
rendered together.

**Q3. Why does TextInput use onChangeText instead of onChange with event.target.value?**

React Native's `TextInput` provides the updated text directly to
`onChangeText`, so the handler can store that string without extracting it from
a browser-style event. React Native inputs are native controls rather than
HTML elements with `event.target.value`.
