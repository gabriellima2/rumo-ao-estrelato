import { useState } from 'react'
import { ExpandableCard } from '@/shared/components/dashboard/expandable-card'
import {
	CardList,
	CardListEmpty,
	CardListItem,
} from '@/shared/components/dashboard/card-list'
import type { PlayerCareerAchievementGroup } from '../utils/group-player-achievements'

type PlayerCareerAchievementsProps = {
	achievementGroups: PlayerCareerAchievementGroup[]
}

export function PlayerCareerAchievements({
	achievementGroups,
}: PlayerCareerAchievementsProps) {
	const [expandedGroupKey, setExpandedGroupKey] = useState<string | null>(null)

	function toggleGroup(key: string) {
		setExpandedGroupKey((current) => (current === key ? null : key))
	}

	if (achievementGroups.length === 0) {
		return <CardListEmpty align="left">Nenhum título registrado</CardListEmpty>
	}

	return (
		<CardList>
			{achievementGroups.map((group) => {
				const isExpanded = expandedGroupKey === group.key

				return (
					<CardListItem key={group.key}>
						<ExpandableCard
							title={group.label}
							description={`${group.count} ${group.count === 1 ? 'título' : 'títulos'}`}
							isExpanded={isExpanded}
							onToggle={() => toggleGroup(group.key)}
						>
							<ul className="mt-2 ml-3 space-y-2 border-l pl-4">
								{group.items.map((item) => (
									<li key={item.id} className="bg-card rounded-lg border p-3">
										<p className="text-sm font-medium">{item.name}</p>
										<p className="text-muted-foreground text-xs">
											{item.seasonTitle} · {item.clubName}
										</p>
									</li>
								))}
							</ul>
						</ExpandableCard>
					</CardListItem>
				)
			})}
		</CardList>
	)
}
