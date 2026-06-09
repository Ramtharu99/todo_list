import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

const BANNER_ID = __DEV__
    ? 'ca-app-pub-3940256099942544/6300978111'
    : Platform.OS === 'ios'
        ? 'ca-app-pub-7675815481756205/3425102665'
        : 'ca-app-pub-7675815481756205/7172775983';

export default function BannerAdComponent() {
    return (
        <View style={styles.container}>
            <BannerAd
                unitId={BANNER_ID}
                size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER}
                requestOptions={{ requestNonPersonalizedAdsOnly: true }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 80,
        width: '100%',
        backgroundColor: '#f9fafb',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#e5e7eb',
    },
});
