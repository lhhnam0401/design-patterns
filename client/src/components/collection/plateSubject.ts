import type { TopicArticleData } from '../../data/collections'
import { architectureSubject, patternSubject, type PlateSubject } from '../../scenes/explorer/subject'

/** What a topic's plate annotates: the boxes of an architecture diagram, or the classes of a UML diagram. */
export function plateSubject(article: TopicArticleData): PlateSubject {
  switch (article.kind) {
    case 'concept':
    case 'case-study':
      return architectureSubject(article.diagram)
    case 'principle':
      return patternSubject(article.diagram)
    case 'architecture':
      return article.structure.kind === 'boxes' ? architectureSubject(article.structure.diagram) : patternSubject(article.structure.diagram)
  }
}
