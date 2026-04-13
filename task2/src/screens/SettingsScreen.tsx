import React, { useState } from 'react';
import { View, Text, Switch } from 'react-native';

export default function SettingsScreen() {
    const [darkMode, setDarkMode] = useState(false);

    return (
        <View>
            <Text>Settings Screen</Text>

            <Text>Dark Mode</Text>
            <Switch
                value={darkMode}
                onValueChange={setDarkMode}
            />
        </View>
    );
}