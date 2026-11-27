import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  createAchievementSchema,
  updateAchievementSchema,
} from '../src/modules/profiles/profiles.schemas.js'

describe('Achievement Certificate Date Validation', () => {
  const getTodayStr = () => {
    const d = new Date()
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }

  const getFutureDateStr = (daysAhead = 1) => {
    const d = new Date()
    d.setDate(d.getDate() + daysAhead)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }

  const getPastDateStr = (daysAgo = 30) => {
    const d = new Date()
    d.setDate(d.getDate() - daysAgo)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }

  it('allows certificate date equal to today', () => {
    const today = getTodayStr()
    const res = createAchievementSchema.safeParse({
      body: {
        title: 'Certified Cloud Practitioner',
        date: today,
      },
    })
    assert.equal(res.success, true, 'Today should be valid')
    assert.equal(res.data.body.date, today)
  })

  it('allows certificate date in the past', () => {
    const past = getPastDateStr(100)
    const res = createAchievementSchema.safeParse({
      body: {
        title: 'Certified Kubernetes Administrator',
        date: past,
      },
    })
    assert.equal(res.success, true, 'Past date should be valid')
    assert.equal(res.data.body.date, past)
  })

  it('allows certificate without a date (null or undefined)', () => {
    const resNull = createAchievementSchema.safeParse({
      body: {
        title: 'Award of Excellence',
        date: null,
      },
    })
    assert.equal(resNull.success, true, 'Null date should be allowed')

    const resUndef = createAchievementSchema.safeParse({
      body: {
        title: 'Award of Excellence',
      },
    })
    assert.equal(resUndef.success, true, 'Undefined date should be allowed')
  })

  it('rejects certificate date in the future (tomorrow)', () => {
    const tomorrow = getFutureDateStr(1)
    const res = createAchievementSchema.safeParse({
      body: {
        title: 'Future Certificate',
        date: tomorrow,
      },
    })
    assert.equal(res.success, false, 'Future date must be rejected')
    const dateIssue = res.error.issues.find((i) => i.path.includes('date'))
    assert.ok(dateIssue, 'Should have issue for date')
    assert.match(dateIssue.message, /Certificate date cannot be in the future/i)
  })

  it('rejects certificate date in the distant future (e.g. 2099)', () => {
    const res = createAchievementSchema.safeParse({
      body: {
        title: 'Far Future Certificate',
        date: '2099-12-31',
      },
    })
    assert.equal(res.success, false, 'Distant future date must be rejected')
    const dateIssue = res.error.issues.find((i) => i.path.includes('date'))
    assert.ok(dateIssue, 'Should have issue for date')
    assert.match(dateIssue.message, /Certificate date cannot be in the future/i)
  })

  it('rejects invalid calendar dates (e.g. 2026-02-31)', () => {
    const res = createAchievementSchema.safeParse({
      body: {
        title: 'Impossible Date Certificate',
        date: '2026-02-31',
      },
    })
    assert.equal(res.success, false, 'Invalid calendar date must be rejected')
  })

  it('rejects malformed date strings', () => {
    const res = createAchievementSchema.safeParse({
      body: {
        title: 'Malformed Date Certificate',
        date: '27-11-2026',
      },
    })
    assert.equal(res.success, false, 'Malformed date must be rejected')
  })

  it('enforces date validation on updateAchievementSchema as well', () => {
    const tomorrow = getFutureDateStr(1)
    const resFuture = updateAchievementSchema.safeParse({
      params: { id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11' },
      body: { date: tomorrow },
    })
    assert.equal(resFuture.success, false, 'Updating to future date must be rejected')

    const today = getTodayStr()
    const resValid = updateAchievementSchema.safeParse({
      params: { id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11' },
      body: { date: today },
    })
    assert.equal(resValid.success, true, 'Updating to today must be allowed')
  })
})
