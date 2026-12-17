player.onTravelled(SNEAK, function () {
	
})
player.onItemInteracted(IRON_SHOVEL, function () {
    mobs.applyEffect(STRENGTH, mobs.target(ALL_PLAYERS), 20, 70)
})
