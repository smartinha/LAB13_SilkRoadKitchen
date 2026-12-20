import { StyleSheet, View } from 'react-native';
import { COLORS } from '../theme';

type DishIllustrationProps = {
  itemId: string;
  size?: number;
};

export function DishIllustration({ itemId, size = 64 }: DishIllustrationProps) {
  const isStarter = itemId.includes('samsa');
  const isSalad = itemId.includes('salad');
  const isNoodle = itemId === 'lagman';
  const isSoup = itemId === 'shurpa' || itemId === 'mastava';
  const bowlColor = isSalad ? '#5F9C56' : isNoodle ? '#D98743' : isSoup ? '#B96B3F' : '#D59B42';

  return (
    <View
      accessible
      accessibilityLabel={'Illustration of ' + itemId.replaceAll('-', ' ')}
      style={[styles.canvas, { width: size, height: size, borderRadius: size * 0.24 }]}
    >
      <View style={[styles.plate, { width: size * 0.76, height: size * 0.76, borderRadius: size * 0.38 }]} />
      {isStarter ? (
        <View style={[styles.pastryGroup, { width: size * 0.58, height: size * 0.48 }]}>
          <View style={[styles.pastry, { left: size * 0.06, bottom: 0, transform: [{ rotate: '-12deg' }] }]} />
          <View style={[styles.pastry, { right: size * 0.04, bottom: 0, transform: [{ rotate: '12deg' }] }]} />
          <View style={[styles.pastry, styles.pastryCenter, { left: size * 0.2, bottom: size * 0.12 }]} />
          <View style={[styles.pastrySeam, { left: size * 0.28, bottom: size * 0.23 }]} />
        </View>
      ) : (
        <View style={[styles.foodBowl, { width: size * 0.58, height: size * 0.42, borderRadius: size * 0.29, backgroundColor: bowlColor }]}>
          {isSalad ? (
            <>
              <View style={[styles.leaf, { left: '18%', top: '18%', transform: [{ rotate: '-32deg' }] }]} />
              <View style={[styles.leaf, { left: '41%', top: '12%', transform: [{ rotate: '18deg' }] }]} />
              <View style={[styles.leaf, { left: '58%', top: '32%', transform: [{ rotate: '42deg' }] }]} />
              <View style={[styles.tomato, { left: '25%', top: '53%' }]} />
              <View style={[styles.tomato, { left: '53%', top: '56%' }]} />
            </>
          ) : (
            <>
              <View style={[styles.foodDot, { left: '18%', top: '30%' }]} />
              <View style={[styles.foodDot, { left: '42%', top: '19%' }]} />
              <View style={[styles.foodDot, { left: '66%', top: '35%' }]} />
              <View style={[styles.carrot, { left: '27%', top: '61%', transform: [{ rotate: '-24deg' }] }]} />
              <View style={[styles.carrot, { left: '54%', top: '58%', transform: [{ rotate: '21deg' }] }]} />
              {(isNoodle || isSoup) && <View style={[styles.herb, { left: '45%', top: '9%' }]} />}
              {itemId === 'wedding-plov' && <View style={[styles.meat, { left: '39%', top: '47%' }]} />}
            </>
          )}
        </View>
      )}
      <View style={[styles.bowlBase, { width: size * 0.5, height: size * 0.1, borderBottomLeftRadius: size * 0.22, borderBottomRightRadius: size * 0.22 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand, overflow: 'hidden' },
  plate: { position: 'absolute', backgroundColor: COLORS.cream, borderWidth: 2, borderColor: COLORS.white },
  foodBowl: { position: 'absolute', top: '27%', borderWidth: 2, borderColor: COLORS.cream, overflow: 'hidden' },
  bowlBase: { position: 'absolute', top: '63%', backgroundColor: COLORS.terracotta },
  foodDot: { position: 'absolute', width: '15%', height: '19%', borderRadius: 99, backgroundColor: '#F3D590' },
  carrot: { position: 'absolute', width: '23%', height: '8%', borderRadius: 99, backgroundColor: '#F1B54B' },
  meat: { position: 'absolute', width: '19%', height: '19%', borderRadius: 4, backgroundColor: '#79442E' },
  herb: { position: 'absolute', width: '14%', height: '17%', borderTopLeftRadius: 10, borderBottomRightRadius: 10, backgroundColor: COLORS.green, transform: [{ rotate: '35deg' }] },
  leaf: { position: 'absolute', width: '27%', height: '34%', borderTopLeftRadius: 14, borderBottomRightRadius: 14, backgroundColor: '#84B953' },
  tomato: { position: 'absolute', width: '17%', height: '21%', borderRadius: 99, backgroundColor: '#C94B42' },
  pastryGroup: { position: 'absolute', top: '23%' },
  pastry: { position: 'absolute', width: '46%', height: '45%', borderWidth: 2, borderColor: '#FFF1CF', borderRadius: 7, backgroundColor: '#D28B43' },
  pastryCenter: { backgroundColor: '#E6AE60' },
  pastrySeam: { position: 'absolute', width: '25%', height: 2, backgroundColor: '#FFF1CF', transform: [{ rotate: '-48deg' }] },
});
